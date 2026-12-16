import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port = Number(process.env.LANTERN_EXPOSURE_PORT ?? 4490);
const origin = process.env.LANTERN_URL ?? 'http://127.0.0.1:' + port + '/';
const host = process.env.LANTERN_URL ? null : spawn(process.execPath, ['scripts/serve.mjs','dist'], {stdio:'ignore', env:{...process.env,PORT:String(port)}});
let browser;
try {
  for (let i=0; ; i++) {
    try { if ((await fetch(origin)).ok) break; } catch {}
    if (i===59) throw new Error('Gallery server did not respond');
    await new Promise(resolve=>setTimeout(resolve,75));
  }
  browser = await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
  for (const mobile of [false,true]) {
    const page = await browser.newPage(mobile ? {viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'} : {viewport:{width:1280,height:960}});
    const errors=[];
    page.on('pageerror', error=>errors.push(error.message));
    assert((await page.goto(origin))?.ok());
    const link=page.getByRole('link',{name:'Try Exposure Ledger',exact:true});
    const go=page.waitForURL('**/components/exposure-ledger/demo.html');
    await Promise.all([go,mobile?link.tap():link.press('Enter')]);
    await page.evaluate(async()=>{
      await customElements.whenDefined('ll-exposure-ledger');
      window.committed=[];
      document.addEventListener('exposureledgerchange', event=>window.committed.push({frozen:Object.isFrozen(event.detail),total:event.detail.totalLuxHours}));
    });
    const ledger=page.locator('ll-exposure-ledger');
    const lux=ledger.locator('input[name=illuminance]');
    const button=ledger.getByRole('button',{name:'Record estimate'});
    const output=ledger.locator('output');
    const before=await output.innerText();
    await lux.fill('150001');
    await (mobile?button.tap():button.press('Enter'));
    assert.equal(await output.innerText(),before);
    assert.deepEqual(await page.evaluate(()=>window.committed),[]);
    await lux.fill('135');
    assert.equal(await output.innerText(),before);
    await (mobile?button.tap():button.press('Enter'));
    const value=await ledger.evaluate(el=>el.value);
    assert.notEqual(await output.innerText(),before);
    assert.equal(value.totalLuxHours,135*value.hoursPerDay*value.days);
    assert.deepEqual(await page.evaluate(()=>window.committed),[{frozen:true,total:value.totalLuxHours}]);
    await (mobile?button.tap():button.press('Enter'));
    assert.equal(await page.evaluate(()=>window.committed.length),1);
    if(mobile) assert.equal(await ledger.evaluate(el=>el.shadowRoot.querySelector('.ink').getAnimations().length),0);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    await page.close();
  }
  console.log('Exposure Ledger: keyboard, mobile touch, invalid draft, immutable event, no duplicate event and reduced motion passed.');
} finally {
  await browser?.close(); host?.kill();
}
