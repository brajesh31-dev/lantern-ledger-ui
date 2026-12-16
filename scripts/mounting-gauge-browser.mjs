import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const port=Number(process.env.LANTERN_GAUGE_PORT??4491);
const root=process.env.LANTERN_URL??'http://127.0.0.1:'+port+'/';
const host=process.env.LANTERN_URL?null:spawn(process.execPath,['scripts/serve.mjs','dist'],{stdio:'ignore',env:{...process.env,PORT:String(port)}});
let browser;
try {
  for(let i=0;;i++){
    try { if((await fetch(root)).ok)break; } catch {}
    if(i===59) throw Error('Gallery is not responding');
    await new Promise(r=>setTimeout(r,75));
  }
  browser=await chromium.launch({executablePath:process.env.LANTERN_CHROMIUM||undefined});
  for(const mobile of [false,true]){
    const p=await browser.newPage(mobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'}:{viewport:{width:1240,height:850}});
    const errors=[];
    p.on('pageerror',error=>errors.push(error.message));
    assert((await p.goto(root)).ok());
    const link=p.getByRole('link',{name:'Try Mounting Gauge',exact:true});
    await Promise.all([p.waitForURL('**/mounting-gauge/demo.html'),mobile?link.tap():link.press('Enter')]);
    await p.evaluate(async()=>{
      await customElements.whenDefined('ll-mounting-gauge');
      window.events=[];
      document.addEventListener('mountinggaugechange',e=>window.events.push({offset:e.detail.offset,frozen:Object.isFrozen(e.detail)}));
    });
    const g=p.locator('ll-mounting-gauge'),slider=g.getByRole('slider'),submit=g.getByRole('button',{name:'Record position'});
    await slider.press('ArrowRight');
    assert.match(await g.locator('output').innerText(),/35 mm left margin/);
    assert.equal(await g.evaluate(el=>el.offset),-16);
    await slider.press('Escape');
    assert.equal(await slider.inputValue(),'-16');
    await slider.press('End');
    await (mobile?submit.tap():submit.press('Enter'));
    assert.deepEqual(await g.evaluate(el=>el.value),{offset:40,leftMargin:90,rightMargin:10});
    assert.deepEqual(await p.evaluate(()=>window.events),[{offset:40,frozen:true}]);
    await (mobile?submit.tap():submit.press('Enter'));
    assert.equal(await p.evaluate(()=>window.events.length),1);
    assert.equal(await g.locator('[data-mark]').getAttribute('cx'),'378');
    if(mobile) assert.equal(await g.evaluate(el=>el.shadowRoot.querySelector('[data-mark]').getAnimations().length),0);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors,[]);
    await p.close();
  }
  console.log('Mounting Gauge: keyboard, phone touch, reset, bounded margins, frozen commits, and reduced motion verified.');
} finally { await browser?.close(); host?.kill(); }
