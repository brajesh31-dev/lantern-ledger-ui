import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port = Number(process.env.LANTERN_SEQUENCE_PORT ?? 4487);
const url = process.env.LANTERN_URL ?? `http://127.0.0.1:${port}/`;
const host = process.env.LANTERN_URL ? null : spawn(process.execPath, ['scripts/serve.mjs', 'dist'], {
  stdio: 'ignore', env: {...process.env, PORT: String(port)},
});
let browser;
const errors = [];
const initial = ['LL-024', 'LL-031', 'LL-047'];
const moved = ['LL-031', 'LL-024', 'LL-047'];

async function open(options) {
  const page = await (await browser.newContext(options)).newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.url().startsWith(url) && r.status() >= 400) errors.push(r.url() + ': ' + r.status()); });
  assert((await page.goto(url))?.ok());
  assert(await page.getByRole('link', {name: 'Try Exhibition Sequence', exact: true}).isVisible());
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.getByRole('link', {name: 'Try Exhibition Sequence', exact: true}).click();
  assert.match(new URL(page.url()).pathname, /\/components\/exhibition-sequence\/demo\.html$/);
  await page.evaluate(() => customElements.whenDefined('ll-exhibition-sequence'));
  await page.evaluate(() => {
    const sequence = document.querySelector('ll-exhibition-sequence');
    window.exhibitionEvents = [];
    document.addEventListener('exhibitionsequencechange', ({detail}) => window.exhibitionEvents.push({
      order: detail.order, id: detail.movedId, from: detail.from, to: detail.to,
      frozen: Object.isFrozen(detail) && Object.isFrozen(detail.order)
        && Object.isFrozen(detail.items) && detail.items.every(Object.isFrozen),
      animations: sequence.shadowRoot.querySelector('ol').getAnimations({subtree: true}).length,
    }));
  });
  const sequence = page.locator('ll-exhibition-sequence');
  return {page, sequence, button: (direction) => sequence.getByRole('button', {
    name: 'Move Folded lotus shade ' + direction, exact: true,
  }), order: () => sequence.evaluate(el => el.value.order), events: () => page.evaluate(() => window.exhibitionEvents)};
}

try {
  for (let i = 0;; i++) {
    if (await fetch(url).then(r => r.ok, () => false)) break;
    if (i === 59) throw Error('Preview server did not respond');
    await new Promise(resolve => setTimeout(resolve, 75));
  }
  browser = await chromium.launch({executablePath: process.env.LANTERN_CHROMIUM || undefined});
  const desktop = await open({viewport: {width: 1366, height: 960}, reducedMotion: 'no-preference'});
  assert.deepEqual(await desktop.order(), initial);
  const up = desktop.button('up');
  await up.press('Enter');
  assert.deepEqual(await desktop.order(), moved);
  assert.equal(await up.getAttribute('aria-disabled'), 'true');
  assert(await up.evaluate(el => el.getRootNode().activeElement === el));
  assert.equal(await desktop.sequence.getByLabel('Sequence status').innerText(), 'Folded lotus shade moved to position 1 of 3.');
  assert.deepEqual(await desktop.events(), [{order: moved, id: 'LL-031', from: 1, to: 0, frozen: true, animations: 2}]);
  await up.press('Enter');
  assert.equal((await desktop.events()).length, 1);
  await desktop.button('down').press('Space');
  assert.deepEqual(await desktop.order(), initial);
  assert.equal((await desktop.events()).length, 2);

  const mobile = await open({viewport: {width: 390, height: 844}, hasTouch: true, isMobile: true, reducedMotion: 'reduce'});
  await mobile.button('up').tap();
  assert.deepEqual(await mobile.order(), moved);
  assert.equal((await mobile.events())[0].animations, 0);
  assert(await mobile.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.deepEqual(errors, []);
  console.log('Exhibition Sequence: gallery, desktop keyboard/focus/endpoints/commit motion, immutable event, and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  host?.kill();
}
