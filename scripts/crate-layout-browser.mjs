import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';

const port=Number(process.env.LANTERN_CRATE_PORT??4493);
const root=process.env.LANTERN_URL??'http://127.0.0.1:'+port+'/';
const host=process.env.LANTERN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
try{
 for(let i=0;;i++){
  try{if((await fetch(root)).ok)break;}catch{}
  if(i===59)throw Error('Gallery is not responding');
  await new Promise(r=>setTimeout(r,75));
 }
 browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
 for(const mobile of [false,true]){
  const p=await browser.newPage(mobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'}:{viewport:{width:1240,height:850}});
  const errors=[];p.on('pageerror',error=>errors.push(error.message));
  assert((await p.goto(root)).ok());
  const link=p.getByRole('link',{name:'Try Crate Layout',exact:true});
  await Promise.all([p.waitForURL('**/crate-layout/demo.html'),mobile?link.tap():link.press('Enter')]);
  await p.evaluate(async()=>{
   await customElements.whenDefined('ll-crate-layout');window.events=[];
   document.addEventListener('cratelayoutchange',e=>window.events.push({rotation:e.detail.rotation,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.plan)}));
  });
  const crate=p.locator('ll-crate-layout'),rotate=crate.getByRole('button',{name:'Rotate 90°'}),save=crate.getByRole('button',{name:'Record fit'});
  const activate=x=>mobile?x.tap():x.press('Enter');
  await activate(rotate);
  assert.match(await crate.getByRole('status').innerText(),/overhangs/);
  assert.equal(await save.isDisabled(),true);
  assert.equal(await crate.evaluate(el=>el.value),null);
  if(mobile)assert.equal(await crate.evaluate(el=>el.shadowRoot.querySelector('.part').getAnimations().length),0);
  await activate(rotate);await activate(save);await activate(save);
  assert.deepEqual(await p.evaluate(()=>window.events),[{rotation:0,frozen:true}]);
  await crate.evaluate(el=>{el.plan={caseWidth:313,caseHeight:300,objectWidth:280,objectHeight:140};});
  assert.equal(await crate.evaluate(el=>el.value),null);
  await activate(rotate);await activate(save);
  assert.deepEqual(await p.evaluate(()=>window.events),[{rotation:0,frozen:true},{rotation:90,frozen:true}]);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
  await p.close();
 }
 console.log('Crate Layout: desktop and 390px touch, real overhang blocking, offline geometry, frozen commits and reduced motion passed.');
}finally{await browser?.close();host?.kill();}
