import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const port=Number(process.env.LANTERN_OPENING_PORT??4494);
const root=process.env.LANTERN_URL??'http://127.0.0.1:'+port+'/';
const host=process.env.LANTERN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
try{
 for(let i=0;;i++){try{if((await fetch(root)).ok)break;}catch{}if(i===59)throw Error('Gallery is not responding');await new Promise(r=>setTimeout(r,75));}
 browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
 for(const mobile of [false,true]){
  const p=await browser.newPage(mobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'}:{viewport:{width:1240,height:850}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  assert((await p.goto(root)).ok());
  const link=p.getByRole('link',{name:'Try Opening Cue Register',exact:true});
  await Promise.all([p.waitForURL('**/opening-cue-register/demo.html'),mobile?link.tap():link.press('Enter')]);
  await p.evaluate(async()=>{await customElements.whenDefined('ll-opening-cue-register');window.events=[];document.addEventListener('openingcuechange',e=>window.events.push({action:e.detail.action,index:e.detail.value.index,frozen:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.value)}));});
  const el=p.locator('ll-opening-cue-register'),go=el.getByRole('button',{name:'Go to next cue'}),click=x=>mobile?x.tap():x.press('Enter');
  await click(go);
  await click(el.getByRole('button',{name:'Hold',exact:true}));
  assert.equal(await go.isDisabled(),true);
  assert.equal(await el.evaluate(e=>e.value.phase),'held');
  await click(el.getByRole('button',{name:'Resume'}));
  assert.equal(await el.evaluate(e=>e.value.index),0);
  await click(go);await click(go);
  if(mobile)assert.equal(await el.evaluate(e=>e.shadowRoot.querySelector('.proof').getAnimations().length),0);
  await click(el.getByRole('button',{name:'Finish run'}));
  assert.equal(await el.evaluate(e=>e.value.phase),'complete');
  assert.equal(await el.evaluate(e=>e.shadowRoot.activeElement?.textContent),'Reset');
  await click(el.getByRole('button',{name:'Reset'}));
  assert.equal(await el.evaluate(e=>e.value.index),-1);
  assert.equal(await el.evaluate(e=>e.shadowRoot.activeElement?.textContent),'Go to next cue');
  assert.deepEqual(await p.evaluate(()=>window.events),['go','hold','resume','go','go','go','reset'].map((action,i)=>({action,index:[0,0,0,1,2,2,-1][i],frozen:true})));
  await el.evaluate(e=>{e.cues=[]});
  assert.equal(await go.isDisabled(),true);
  assert.match(await el.getByRole('status').innerText(),/No cues loaded/);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
  await p.close();
 }
 console.log('Opening Cue Register: keyboard, 390px touch, hold/resume, terminal focus, reduced motion and frozen events passed.');
}finally{await browser?.close();host?.kill();}
