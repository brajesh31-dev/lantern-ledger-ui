import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port=Number(process.env.LANTERN_PREVIEW_PORT??4484);
const origin=process.env.LANTERN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.LANTERN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{
  stdio:'ignore',env:{...process.env,PORT:String(port)},
});
let browser;
const errors=[];
async function visit(options){
  const context=await browser.newContext(options);
  const page=await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',response=>{if(response.url().startsWith(origin)&&response.status()>=400)errors.push(response.url()+': '+response.status());});
  assert((await page.goto(origin))?.ok());
  assert.equal(await page.getByRole('heading',{level:1}).count(),1);
  assert.match(await page.title(),/Lantern Ledger/i);
  assert((await page.goto(new URL('components/lantern-contact-sheet/demo.html',origin).href))?.ok());
  await page.evaluate(()=>customElements.whenDefined('ll-lantern-contact-sheet'));
  const control=page.locator('ll-lantern-contact-sheet');
  await control.waitFor();
  const radio=name=>control.getByRole('radio',{name,exact:true});
  const button=name=>control.getByRole('button',{name,exact:true});
  return {page,radio,button,control};
}

try{
  for(let i=0;;i++){
    try{if((await fetch(origin)).ok)break;}catch(error){if(i===59)throw error;}
    if(i===59)throw Error('No preview server');
    await new Promise(resolve=>setTimeout(resolve,75));
  }
  browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
  const desktop=await visit({viewport:{width:1360,height:960}});
  assert.equal(await desktop.control.evaluate(el=>el.value.records.length),6);
  await desktop.page.evaluate(()=>{
    window.lanternActions=[];
    document.addEventListener('lanterncontactsheetchange',e=>{
      window.lanternActions.push({action:e.detail.action,openId:e.detail.openId,frozen:Object.isFrozen(e.detail)});
    });
  });
  await desktop.radio('Ribbed paper').focus();
  await desktop.page.keyboard.press('Space');
  assert.equal(await desktop.radio('Ribbed paper').isChecked(),true);
  const item=desktop.button('View Celadon pear');
  await item.focus();
  await desktop.page.keyboard.press('Enter');
  const dialog=desktop.control.getByRole('dialog',{name:'Lantern details'});
  await dialog.waitFor({state:'visible'});
  assert.equal(await desktop.control.evaluate(el=>el.value.openId),'celadon-pear');
  await desktop.page.keyboard.press('ArrowRight');
  assert.equal(await desktop.control.evaluate(el=>el.value.openId),'honey-oval');
  await desktop.page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  assert(await desktop.button('View Honey oval').evaluate(el=>el===el.getRootNode().activeElement));
  const actions=await desktop.page.evaluate(()=>window.lanternActions);
  assert.deepEqual(actions.map(x=>x.action),['filter','open','next','close']);
  assert(actions.every(x=>x.frozen));
  const mobile=await visit({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  assert(await mobile.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  await mobile.radio('Ribbed paper').tap();
  await mobile.button('View Celadon pear').tap();
  await mobile.button('Next lantern').tap();
  await mobile.button('Close details').tap();
  assert.equal(await mobile.control.evaluate(el=>el.value.openId),null);
  assert(await mobile.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Lantern Contact Sheet: desktop keyboard, filter/detail sequencing and focus, and 390px reduced-motion touch passed.');
} finally {
  await browser?.close();
  host?.kill();
}
