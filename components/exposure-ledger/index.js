const LIMITS=Object.freeze({illuminance:[0,150000],hoursPerDay:[0,24],days:[1,3660],allowance:[1,1e12]});
const DEFAULTS=Object.freeze({illuminance:60,hoursPerDay:8,days:28,allowance:18000});
const fmt=new Intl.NumberFormat('en',{maximumFractionDigits:2});
export function estimateExposure(input){
  const plan={};
  for(const [key,[low,high]] of Object.entries(LIMITS)){
    const n=input?.[key];
    if(!Number.isFinite(n)||n<low||n>high||(key==='days'&&!Number.isInteger(n))) throw new RangeError('Invalid '+key);
    plan[key]=n;
  }
  const totalLuxHours=plan.illuminance*plan.hoursPerDay*plan.days;
  const remainder=plan.allowance-totalLuxHours;
  // Snap tiny floating point error at equality, not meaningful differences.
  const equal=Math.abs(remainder)<=Number.EPSILON*Math.max(totalLuxHours,plan.allowance)*4;
  return Object.freeze({...plan,totalLuxHours,remainingLuxHours:equal?0:remainder,ratio:equal?1:totalLuxHours/plan.allowance,
    relation:equal?'equal':remainder>0?'under':'over'});
}
const descriptions=[
  ['illuminance','Illuminance','lx',0,150000,'any'],
  ['hoursPerDay','Hours per day','h',0,24,'any'],
  ['days','Display days','days',1,3660,'1'],
  ['allowance','Planning allowance','lx·h',1,1e12,'any']
];
const style=`
:host{display:block;color:var(--ll-exposure-ink,#252b2d);font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
.sheet{--ink:var(--ll-exposure-ink,#252b2d);--paper:#f8f5eb;--line:#8e8b7f;--accent:var(--ll-exposure-accent,#894425);background:var(--paper);border-block:1px solid var(--line);padding:clamp(1rem,3.5vw,2.6rem);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(1.5rem,4vw,4rem);color:var(--ink)}
form{display:grid;gap:.9rem;margin:0;align-content:start}
.fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.8rem 1.1rem}
label{display:grid;gap:.28rem;font-weight:650;font-size:.83rem}
.unit{font-weight:400;font-size:.73rem;color:#514d43}
input,button{font:inherit;min-height:44px;border-radius:0}
input{min-width:0;width:100%;border:1px solid #767267;background:#fffdf7;color:var(--ink);padding:.42rem .55rem;font-variant-numeric:tabular-nums}
input:focus-visible,button:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
button{width:fit-content;max-width:100%;padding:.5rem .8rem;border:1px solid var(--ink);background:var(--ink);color:#fffdf7;cursor:pointer}
button:hover{background:var(--accent)}
.hint{margin:0;color:#514d43;font-size:.81rem}
.proof{margin:0;min-width:0;display:grid;align-content:start;gap:.6rem;border-inline-start:1px solid var(--line);padding-inline-start:clamp(1rem,2.6vw,2rem)}
.kicker{font:700 .72rem/1.3 monospace;letter-spacing:.12em;text-transform:uppercase}
.total{font:clamp(1.8rem,4.4vw,3.45rem)/1.02 Georgia,serif;overflow-wrap:anywhere;font-variant-numeric:lining-nums tabular-nums}
.total small{font:600 .82rem system-ui,sans-serif;white-space:nowrap}
.strip{position:relative;height:25px;border-block-end:1px solid #767267;background:repeating-linear-gradient(to right,#767267 0 1px,transparent 1px 20%);margin-block-start:.32rem}
.ink{position:absolute;bottom:0;left:0;width:100%;height:9px;transform-origin:left center;transform:scaleX(var(--fill,0));background:var(--accent)}
.allowance{position:absolute;inset-block:0;left:80%;width:2px;background:var(--ink)}
.scale{position:relative;height:1.1rem;font:600 .69rem monospace;line-height:1.35}
.scale span:last-child{position:absolute;left:80%;transform:translateX(-80%);white-space:nowrap}
.output{display:block;font-weight:650;font-size:.9rem;overflow-wrap:anywhere}
.proof[data-over] .output{color:var(--accent)}
@media(max-width:680px){.sheet{grid-template-columns:1fr}.proof{border-inline-start:0;border-block-start:1px solid var(--line);padding:1rem 0 0}}
@media(max-width:345px){.fields{grid-template-columns:1fr}}
@media(forced-colors:active){.ink{background:Highlight;forced-color-adjust:none}.allowance{background:CanvasText;forced-color-adjust:none}}
`;
const Base=globalThis.HTMLElement??class {};
export class ExposureLedger extends Base{
  #current=estimateExposure(DEFAULTS);#ink;#animation;#form;#proof;#output;#total;#hint;
  get value(){return this.#current;}
  get plan(){const {illuminance,hoursPerDay,days,allowance}=this.#current;return Object.freeze({illuminance,hoursPerDay,days,allowance});}
  set plan(input){const next=estimateExposure(input);this.#commit(next,false,false);}
  constructor(){
    super();
    const root=this.attachShadow({mode:'open'});
    root.innerHTML='<style>'+style+'</style><section class="sheet" aria-label="Exposure ledger"><form><div class="fields">'+
      descriptions.map(([key,label,unit,min,max,step])=>'<label>'+label+'<span class="unit" id="unit-'+key+'">'+unit+'</span><input type="number" aria-label="'+label+'" aria-describedby="unit-'+key+'" name="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" required></label>').join('')+
      '</div><button type="submit">Record estimate</button><p class="hint">Planning estimate only. This does not set a safe exposure limit.</p><p class="hint" data-draft hidden>Inputs changed. Record to update the estimate.</p></form>'+
      '<figure class="proof"><figcaption class="kicker">Recorded exposure</figcaption><div class="total" aria-hidden="true"><span></span> <small>lx·h</small></div><div aria-hidden="true"><div class="strip"><span class="ink"></span><span class="allowance"></span></div><div class="scale"><span>Zero</span><span>Allowance mark</span></div></div><output class="output" aria-live="polite" aria-atomic="true"></output><p class="hint">The marked line is your allowance. The strip shows up to 125%; the result keeps the uncapped total.</p></figure></section>';
    this.#form=root.querySelector('form');this.#proof=root.querySelector('figure');this.#output=root.querySelector('output');
    this.#ink=root.querySelector('.ink');this.#total=root.querySelector('.total span');this.#hint=root.querySelector('[data-draft]');
    this.#form.addEventListener('input',()=>{this.#hint.hidden=false;});
    this.#form.addEventListener('submit',event=>{
      event.preventDefault();
      const input=Object.fromEntries(descriptions.map(([key])=>[key,this.#form.elements.namedItem(key).valueAsNumber]));
      this.#commit(estimateExposure(input),true,true);
    });
    this.#commit(this.#current,false,false);
  }
  #commit(next,animate,emit){
    const old=this.#current;
    const before=Math.min(1,old.ratio*.8),after=Math.min(1,next.ratio*.8);
    const changed=descriptions.some(([key])=>old[key]!==next[key]);
    this.#current=next;
    if(!emit) for(const [key] of descriptions)this.#form.elements.namedItem(key).value=String(next[key]);
    this.#hint.hidden=true;
    this.#proof.toggleAttribute('data-over',next.relation==='over');
    this.#total.textContent=fmt.format(next.totalLuxHours);
    const balance=next.relation==='equal'?'Exactly at your planning allowance.':
      fmt.format(Math.abs(next.remainingLuxHours))+' lux-hours '+next.relation+' your planning allowance.';
    this.#output.textContent=fmt.format(next.totalLuxHours)+' lux-hours recorded. '+balance;
    this.#animation?.cancel();
    this.#ink.style.setProperty('--fill',String(after));
    if(animate&&before!==after&&this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: no-preference)').matches){
      this.#animation=this.#ink.animate([{transform:'scaleX('+before+')'},{transform:'scaleX('+after+')'}],{duration:230,easing:'cubic-bezier(.2,.7,.3,1)'});
    }
    if(emit&&changed) this.dispatchEvent(new CustomEvent('exposureledgerchange',{detail:next,bubbles:true,composed:true}));
  }
}
if(globalThis.customElements&&!customElements.get('ll-exposure-ledger'))customElements.define('ll-exposure-ledger',ExposureLedger);
