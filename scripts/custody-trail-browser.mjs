import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
const port=Number(process.env.LANTERN_CUSTODY_PORT??4492);
const root=process.env.LANTERN_URL??'http://127.0.0.1:'+port+'/';
const server=process.env.LANTERN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
(async()=>{
 let browser;
 try {
  for(let i=0;;i++){
   try {if((await fetch(root)).ok)break;}catch{}
   if(i===35)throw Error('Local server not available');
   await new Promise(r=>setTimeout(r,75));
  }
  browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
  for(const mobile of [false,true]){
   const p=await browser.newPage(mobile?{viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'}:{viewport:{width:1240,height:850}});
   const errors=[];
   p.on('pageerror',error=>errors.push(error.message));
   assert((await p.goto(root)).ok());
   const link=p.getByRole('link',{name:'Try Custody Trail',exact:true});
   await Promise.all([p.waitForURL('**/custody-trail/demo.html'),mobile?link.tap():link.press('Enter')]);
   await p.evaluate(async()=>{
    await customElements.whenDefined('ll-custody-trail');
    window.events=[];
    document.addEventListener('custodytrailchange',e=>window.events.push({action:e.detail.action,record:e.detail.value.record?.id,immutable:Object.isFrozen(e.detail)&&Object.isFrozen(e.detail.value)}));
   });
   const g=p.locator('ll-custody-trail'),entry=g.getByRole('button',{name:/Custody suggested/}),confirm=g.getByRole('radio',{name:'Confirmed only'});
   await(mobile?entry.tap():entry.press('Enter'));
   assert.match(await g.locator('article').innerText(),/Neither the recipient nor the date has been confirmed/);
   if(mobile)assert.equal(await g.evaluate(el=>el.shadowRoot.querySelector('.stamp').getAnimations().length),0);
   if(mobile)await confirm.tap(); else await confirm.press('Space');
   assert.equal(await entry.isVisible(),false);
   assert.equal(await g.evaluate(el=>el.value.record.id),'maker');
   assert.deepEqual(await p.evaluate(()=>window.events),[{action:'select',record:'transfer',immutable:true},{action:'filter',record:'maker',immutable:true}]);
   await g.evaluate(el=>{el.records=[{id:'pending',title:'<b>Unconfirmed</b>',dateLabel:'Possibly 1910',evidence:'unknown'}]});
   assert.match(await g.locator('[part=empty]').innerText(),/No records/);
   await g.getByRole('radio',{name:'All evidence'}).check();
   assert.match(await g.locator('article h2').innerText(),/<b>Unconfirmed<\/b>/);
   assert.equal(await g.locator('article h2 b').count(),0);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   await p.close();
  }
  console.log('Custody Trail: desktop keyboard and 390px touch, uncertain-date preservation, empty state, frozen events, safe literal text and reduced motion passed.');
 }finally{await browser?.close();server?.kill()}
})().catch(e=>{console.error(e);process.exitCode=1;});
