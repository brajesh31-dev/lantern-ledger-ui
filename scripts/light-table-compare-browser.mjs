import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port = Number(process.env.LANTERN_COMPARE_PORT ?? 4485);
const root = process.env.LANTERN_URL ?? `http://127.0.0.1:${port}/`;
const url = new URL('components/light-table-compare/demo.html', root).href;
const server = process.env.LANTERN_URL ? null : spawn(process.execPath, ['scripts/serve.mjs','dist'], {
  stdio:'ignore', env:{...process.env,PORT:String(port)}
});
let browser;
const errors=[];
async function visit(options){
  const context=await browser.newContext(options);
  const page=await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',response=>{if(response.url().startsWith(root)&&response.status()>=400)errors.push(response.url()+': '+response.status());});
  assert((await page.goto(root))?.ok());
  await page.getByRole('link',{name:'Try Light Table Compare',exact:true}).click();
  assert.equal(new URL(page.url()).pathname,new URL(url).pathname);
  await page.evaluate(()=>customElements.whenDefined('ll-light-table-compare'));
  const control=page.locator('ll-light-table-compare');
  await control.waitFor();
  return {page,control,slider:control.getByRole('slider',{name:'Reveal position',exact:true}),
    button:name=>control.getByRole('button',{name,exact:true}),value:()=>control.evaluate(el=>el.value)};
}

try{
  for(let i=0;;i++){
    try{if((await fetch(root)).ok)break;}catch(error){if(i===59)throw error;}
    if(i===59)throw Error('Preview server did not respond');
    await new Promise(resolve=>setTimeout(resolve,75));
  }
  browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
  const desktop=await visit({viewport:{width:1360,height:960}});
  assert.equal((await desktop.value()).position,50);
  await desktop.page.evaluate(()=>{
    window.compareChanges=[];
    document.addEventListener('lighttablecomparechange',e=>{
      window.compareChanges.push({position:e.detail.position,source:e.detail.source,
        frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.left)&&Object.isFrozen(e.detail.right)});
    });
  });
  await desktop.slider.focus();
  await desktop.page.keyboard.press('ArrowRight');
  assert((await desktop.value()).position>50);
  await desktop.page.keyboard.press('Home');
  assert.equal((await desktop.value()).position,0);
  await desktop.page.keyboard.press('End');
  assert.equal((await desktop.value()).position,100);
  await desktop.button('Split evenly').click();
  assert.equal((await desktop.value()).position,50);
  assert.equal((await desktop.value()).left.label,'Cut paper pattern');
  assert.equal((await desktop.value()).right.label,'Assembled lantern');
  const changes=await desktop.page.evaluate(()=>window.compareChanges);
  assert.deepEqual(changes.map(e=>e.source),['slider','slider','slider','stop']);
  assert(changes.every(e=>e.frozen));
  const mobile=await visit({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await mobile.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await mobile.button('Show left').tap();
  assert.equal((await mobile.value()).position,100);
  await mobile.button('Show right').tap();
  assert.equal((await mobile.value()).position,0);
  assert(await mobile.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Light Table Compare: keyboard range boundaries, immutable committed changes, and 390px reduced-motion touch verified.');
} finally {
  await browser?.close();
  server?.kill();
}
