import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const port=Number(process.env.LANTERN_STARTER_PORT??4495);
const root=process.env.LANTERN_URL??'http://127.0.0.1:'+port+'/';
const host=process.env.LANTERN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
try{
 for(let i=0;;i++){
  try{if((await fetch(root)).ok)break;}catch{}
  if(i===59)throw Error('Gallery not ready');
  await new Promise(r=>setTimeout(r,75));
 }
 browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
 assert((await p.goto(root)).ok());
 assert.equal(await p.locator('code[id^="install-"]').count(),9);
 assert.equal(await p.locator('[data-copy]').count(),9);
 assert.deepEqual(await p.locator('code[id^="install-"]').allTextContents(),await p.locator('code[id^="install-"]').evaluateAll(el=>el.map(x=>'npm install @brajesh31-dev/'+x.id.replace('install-','')+'@1.0.0 --registry=https://npm.pkg.github.com')));
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert((await p.goto(new URL('examples/exhibition-desk/index.html',root).href))?.ok());
 const gauge=p.locator('ll-mounting-gauge'),ledger=p.locator('ll-exposure-ledger');
 await gauge.getByRole('slider').press('End');
 await gauge.getByRole('button',{name:'Record position'}).tap();
 assert.match(await p.locator('#desk-event').innerText(),/90 mm left, 10 mm right/);
 await ledger.locator('input[name=illuminance]').fill('75');
 await ledger.getByRole('button',{name:'Record estimate'}).tap();
 assert.match(await p.locator('#desk-event').innerText(),/16,800 lux-hours/);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 console.log('Verified all nine install commands and the 390px composed example.');
}finally{await browser?.close();host?.kill();}
