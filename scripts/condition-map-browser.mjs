import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const port=Number(process.env.LANTERN_CONDITION_PORT??4488);
const origin=process.env.LANTERN_URL??`http://127.0.0.1:${port}/`;
const host=process.env.LANTERN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],
  {stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
const errors=[];
async function open(config){
  const page=await (await browser.newContext({acceptDownloads:true,...config})).newPage();
  const interactionRequests=[];
  let interact=false;
  page.on('pageerror',error=>errors.push(error.message));
  page.on('response',response=>{
    if(response.url().startsWith(origin)&&response.status()>=400)errors.push(response.url()+': '+response.status());
  });
  page.on('request',request=>{
    const url=new URL(request.url());
    if(['http:','https:'].includes(url.protocol)&&(interact||url.origin!==new URL(origin).origin)){
      interactionRequests.push(request.url());
    }
  });
  assert((await page.goto(origin))?.ok());
  const entry=page.getByRole('link',{name:'Try Condition Map',exact:true});
  const navigate=page.waitForURL(url=>url.pathname.endsWith('/components/condition-map/demo.html'));
  if(config.hasTouch) await Promise.all([navigate,entry.tap()]);
  else {await entry.focus(); await Promise.all([navigate,entry.press('Enter')]);}
  await page.waitForLoadState('load');
  await page.evaluate(async()=>{
    await customElements.whenDefined('ll-condition-map');
    window.conditionEvents=[];
    document.addEventListener('conditionmapchange',({detail,bubbles,composed})=>{
      window.conditionEvents.push({action:detail.action,source:detail.source,region:detail.value.selectedRegion,
        frozen:Object.isFrozen(detail)&&Object.isFrozen(detail.value)&&Object.isFrozen(detail.value.regions)
          &&detail.value.regions.every(Object.isFrozen),bubbles,composed});
    });
  });
  interact=true;
  const map=page.locator('ll-condition-map');
  return {page,map,interactionRequests,state:map.getByRole('combobox',{name:'Review state'}),
    note:map.getByRole('textbox',{name:'Review note'}),button:name=>map.getByRole('button',{name,exact:true}),
    value:()=>map.evaluate(node=>node.value),events:()=>page.evaluate(()=>window.conditionEvents)};
}

try{
  for(let i=0;;i++){
    try{if((await fetch(origin)).ok)break;}catch(error){if(i===59)throw error;}
    if(i===59)throw Error('Lantern Ledger preview did not respond');
    await new Promise(resolve=>setTimeout(resolve,75));
  }
  browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
  const d=await open({viewport:{width:1366,height:960}});
  const seam=d.button('Folded seam');
  await seam.focus(); await seam.press('Enter');
  assert.equal(await seam.getAttribute('aria-pressed'),'true');
  assert.deepEqual(await d.events(),[{action:'select',source:'button',region:'folded-seam',frozen:true,bubbles:true,composed:true}]);
  await d.state.selectOption('attention'); await d.note.fill('Discard this draft');
  await d.note.press('Escape');
  assert.equal(await d.state.inputValue(),'unexamined');
  assert.equal(await d.note.inputValue(),'');
  assert.match(await d.map.locator('output').innerText(),/Edits cancelled/);
  assert.equal((await d.events()).length,1);
  await d.state.selectOption('attention');
  await d.button('Cancel edits').press('Space');
  assert.equal(await d.state.inputValue(),'unexamined');
  assert.equal((await d.events()).length,1);
  for(const state of ['monitor','attention','monitor']){
    await d.state.selectOption(state);
    await d.note.fill(state==='monitor'?'Shallow crease at seam':'Inspect in raking light');
    await d.button('Apply review').press('Enter');
    assert.equal((await d.value()).regions.find(r=>r.id==='folded-seam').state,state);
    assert.deepEqual((await d.events()).at(-1),
      {action:'review',source:'form',region:'folded-seam',frozen:true,bubbles:true,composed:true});
  }
  await d.note.fill('Do not export this draft');
  const expected=await d.map.evaluate(node=>node.exportText);
  assert.match(expected,/Shallow crease at seam/);
  assert.doesNotMatch(expected,/Do not export/);
  const [file]=await Promise.all([d.page.waitForEvent('download'),d.button('Download condition JSON').press('Enter')]);
  assert.equal(file.suggestedFilename(),'LL-C01-condition.json');
  assert.equal(await readFile(await file.path(),'utf8'),expected);
  assert.match(await d.map.locator('output').innerText(),/Unapplied edits were not included/);

  const m=await open({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const graphic=m.map.getByRole('img',{name:/Sorrel lantern condition graphic/});
  const box=await graphic.boundingBox();
  assert(box);
  await graphic.tap({position:{x:box.width*.75,y:box.height*.55}});
  assert.equal((await m.value()).selectedRegion,'folded-seam');
  await graphic.tap({position:{x:box.width*.5,y:box.height*.85}});
  assert.equal((await m.value()).selectedRegion,'lower-tie');
  assert.equal((await m.events()).at(-1).source,'map');
  await m.state.selectOption('stable'); await m.button('Apply review').tap();
  assert.equal((await m.value()).regions.find(r=>r.id==='lower-tie').state,'stable');
  assert(await m.page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches));
  assert.equal(await m.map.evaluate(node=>node.shadowRoot.querySelector('.dot.current').getAnimations().length),0);
  assert(await m.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual([...d.interactionRequests,...m.interactionRequests],[]);
  assert.deepEqual(errors,[]);
  console.log('Condition Map: keyboard cancellation, state reversals, committed JSON, 390px touch and reduced motion; no network requests on interaction.');
} finally {
  await browser?.close();
  host?.kill();
}
