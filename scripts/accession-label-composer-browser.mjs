import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port=Number(process.env.LANTERN_LABEL_PORT??4486);
const origin=process.env.LANTERN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.LANTERN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(options){
  const page=await (await browser.newContext(options)).newPage();
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)errors.push(r.url()+': '+r.status());});
  assert((await page.goto(origin))?.ok());
  await page.getByRole('link',{name:'Try Accession Label Composer',exact:true}).click();
  assert.match(new URL(page.url()).pathname,/\/components\/accession-label-composer\/demo\.html$/);
  await page.evaluate(()=>customElements.whenDefined('ll-accession-label-composer'));
  const control=page.locator('ll-accession-label-composer');
  return {page,control,field:name=>control.getByRole('textbox',{name,exact:true}),
    button:name=>control.getByRole('button',{name,exact:true}),value:()=>control.evaluate(el=>el.value)};
}
try{
  for(let i=0;;i++){
    try{if((await fetch(origin)).ok)break;}catch(error){if(i===59)throw error;}
    if(i===59)throw Error('Preview server did not respond');
    await new Promise(resolve=>setTimeout(resolve,75));
  }
  browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
  const d=await open({viewport:{width:1360,height:960},permissions:['clipboard-read','clipboard-write']});
  assert.equal((await d.value()).accessionId,'LL-002');
  await d.page.evaluate(()=>{
    window.labelExports=[];
    document.addEventListener('accessionlabelexport',e=>window.labelExports.push({
      method:e.detail.method,text:e.detail.text,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.label)
    }));
  });
  await d.field('Object title').fill('Paper star study');
  await d.field('Accession ID').fill('LL-123');
  await d.field('Provenance note').fill('Workshop sample');
  assert.equal((await d.value()).title,'Paper star study');
  assert.match(await d.control.getByRole('region',{name:'Accession label preview'}).innerText(),/Paper star study/);
  assert.deepEqual(await d.page.evaluate(()=>window.labelExports),[]);
  const expected=await d.control.evaluate(el=>el.exportText);
  assert.match(expected,/LL-123/);
  assert.match(expected,/Workshop sample/);
  await d.button('Copy label text').click();
  await d.page.waitForFunction(()=>window.labelExports.length===1);
  assert.equal(await d.page.evaluate(()=>navigator.clipboard.readText()),expected);
  assert.deepEqual(await d.page.evaluate(()=>window.labelExports),[{method:'copy',text:expected,frozen:true}]);
  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce',acceptDownloads:true});
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  const [download]=await Promise.all([m.page.waitForEvent('download'),m.button('Download label text').tap()]);
  assert.match(download.suggestedFilename(),/\.txt$/);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);
  console.log('Accession Label Composer: edit/preview, exact clipboard event, and 390px touch text download verified.');
} finally {
  await browser?.close();
  host?.kill();
}
