const DEFAULT_CUES=[
 {id:'lights',title:'Set entry lights',instruction:'Check that the entrance is ready for visitors.'},
 {id:'table',title:'Open the reading table',instruction:'Place the captions and reading copies on the table.'},
 {id:'welcome',title:'Welcome visitors',instruction:'Hand off the entrance to the floor team.'}
];
const STANDBY=Object.freeze({phase:'standby',index:-1});
const clean=(x,max)=>typeof x==='string'?x.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max):'';
export function normalizeOpeningCues(input){
 const seen=new Set(),rows=[];
 if(Array.isArray(input))for(const x of input.slice(0,100)){
  const id=typeof x?.id==='string'&&/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$/.test(x.id)?x.id:'';
  const title=clean(x?.title,90);
  if(!id||!title||seen.has(id))continue;
  seen.add(id);
  rows.push(Object.freeze({id,title,instruction:clean(x.instruction,450)}));
 }
 return Object.freeze(rows);
}
export function advanceOpeningCue(state,action,count){
 if(!Number.isInteger(count)||count<0||count>100)throw new RangeError('Invalid cue count');
 if(!state||!['standby','live','held','complete'].includes(state.phase)||!Number.isInteger(state.index))throw new RangeError('Invalid cue state');
 let {phase,index}=state;
 if((phase==='standby'&&index!==-1)||(phase!=='standby'&&(index<0||index>=count)))throw new RangeError('Invalid cue index');
 if(action==='reset')return STANDBY;
 if(action==='hold'&&phase==='live')phase='held';
 else if(action==='resume'&&phase==='held')phase='live';
 else if(action==='go'&&count>0&&(phase==='standby'||phase==='live')){
  if(index===count-1)phase='complete';
  else {phase='live';index++;}
 }
 return phase===state.phase&&index===state.index?state:Object.freeze({phase,index});
}
const style=":host{display:block;color:#342c29;font:1rem/1.5 system-ui,sans-serif}\n*{box-sizing:border-box}body{margin:0;background:#f2ede2;color:#342c29;font:16px/1.5 system-ui,sans-serif}main{max-width:1090px;margin:auto;padding:clamp(20px,6vw,70px)}\nh1{font:500 clamp(2.7rem,9vw,5.7rem)/.91 Georgia,serif;letter-spacing:-.06em;margin:.1em 0 .17em}p{max-width:52ch}.eyebrow,small{font:600 11px ui-monospace,monospace;letter-spacing:.13em;text-transform:uppercase}.eyebrow{color:#743f34}\n.desk{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start;gap:clamp(20px,5vw,68px);border-top:1px solid #bcae9a;padding-top:1.35rem;margin-top:2rem}\n.well{padding:14px 14px 17px;background:#ddd6ca;border:1px solid #938374;position:relative}.proof{padding:1.2rem clamp(15px,4vw,40px);position:relative;background:#fff9ed;border:1px solid #907965;min-height:230px;box-shadow:4px 4px 0 #b2a18c,8px 8px 0 #c4b6a1;isolation:isolate;overflow:hidden}\n.proof svg{position:absolute;right:-3px;bottom:-9px;width:155px;height:155px;opacity:.22;color:#8d493a;z-index:-1}\n.proof h2{font:500 clamp(1.55rem,5vw,3rem)/1.02 Georgia,serif;letter-spacing:-.035em;margin:.5rem 0}.proof p{max-width:31ch}\n.pin{display:inline-block;background:#9a4132;color:#fffaf4;padding:.3rem .55rem;min-width:80px}\n.notes{margin:0 0 1rem;padding:0;list-style:none}.notes li{display:grid;grid-template-columns:2.3ch 1fr;gap:.65rem;border-bottom:1px solid #b9ae9e;padding:.58rem 0}.notes [aria-current]{font-weight:730;color:#7e3025}.notes small{align-self:center}\n.actions{display:flex;gap:.45rem;flex-wrap:wrap}button{min-height:44px;padding:.55rem .8rem;font:inherit;border:1px solid #392e2a;background:#392e2a;color:#fffdf7}button.secondary{background:transparent;color:inherit}button:disabled{opacity:.65}button:focus-visible{outline:3px solid #9a4132;outline-offset:3px}\n[role=status]{min-height:3ch;font-weight:650;color:#634338}\n@media(max-width:670px){.desk{grid-template-columns:1fr}}\n";
const view="<section class=\"desk\" aria-label=\"Opening cue register\">\n<div class=\"well\"><article class=\"proof\"><small class=\"pin\">Standby</small><h2>Awaiting cue</h2><p class=\"instruction\">When the floor is ready, issue the first cue.</p><svg viewBox=\"0 0 180 180\" fill=\"none\" aria-hidden=\"true\"><path d=\"M20 170V60q70-97 140 0v110M36 170V66q54-78 108 0v104M55 170V73q35-49 70 0v97M14 170h151\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M90 25v123M67 61h46M59 88h62M55 114h70\" stroke=\"currentColor\" stroke-width=\"1.1\"/></svg></article></div>\n<div><ol class=\"notes\" aria-label=\"Opening cues\"></ol>\n<div class=\"actions\"><button type=\"button\" data-go>Go to next cue</button><button type=\"button\" class=\"secondary\" data-hold disabled>Hold</button><button type=\"button\" class=\"secondary\" data-reset disabled>Reset</button></div><p role=\"status\">No cue issued.</p></div>\n</section>";
export class OpeningCueRegister extends (globalThis.HTMLElement??class{}){
 #cues=normalizeOpeningCues(DEFAULT_CUES);
 #state=STANDBY;
 #animation;
 get cues(){return this.#cues}
 set cues(input){this.#cues=normalizeOpeningCues(input);this.#state=STANDBY;this.#list();this.#draw(false);}
 get value(){return Object.freeze({...this.#state,cue:this.#cues[this.#state.index]??null});}
 connectedCallback(){
  if(this.shadowRoot)return;
  const root=this.attachShadow({mode:'open'});root.innerHTML='<style>'+style+'</style>'+view;
  root.querySelector('[data-go]').addEventListener('click',()=>this.#run('go'));
  root.querySelector('[data-hold]').addEventListener('click',()=>this.#run(this.#state.phase==='held'?'resume':'hold'));
  root.querySelector('[data-reset]').addEventListener('click',()=>this.#run('reset'));
  this.#list();this.#draw(false);
 }
 #list(){
  const list=this.shadowRoot?.querySelector('ol');
  if(!list)return;
  const doc=this.ownerDocument;
  list.replaceChildren(...this.#cues.map((cue,i)=>{
   const li=doc.createElement('li'),n=doc.createElement('small'),title=doc.createElement('span');
   n.textContent=String(i+1).padStart(2,'0');
   title.textContent=cue.title;li.append(n,title);return li;
  }));
 }
 #run(action){
  const next=advanceOpeningCue(this.#state,action,this.#cues.length);
  if(next===this.#state)return;
  this.#state=next;
  this.#draw(action==='go'&&next.phase==='live');
  const root=this.shadowRoot;
  if(action==='reset')root.querySelector('[data-go]').focus();
  else if(next.phase==='complete')root.querySelector('[data-reset]').focus();
  this.dispatchEvent(new CustomEvent('openingcuechange',{bubbles:true,composed:true,detail:Object.freeze({action,value:this.value})}));
 }
 #draw(play){
  const root=this.shadowRoot;
  if(!root)return;
  const {phase,index,cue}=this.value,done=phase==='complete',held=phase==='held',live=phase==='live';
  const proof=root.querySelector('.proof'),go=root.querySelector('[data-go]'),hold=root.querySelector('[data-hold]'),reset=root.querySelector('[data-reset]');
  proof.querySelector('.pin').textContent=held?'Hold':done?'Complete':live?'Live '+String(index+1).padStart(2,'0'):'Standby';
  proof.querySelector('h2').textContent=cue?.title??'Awaiting cue';
  proof.querySelector('.instruction').textContent=cue?.instruction??'When the floor is ready, issue the first cue.';
  root.querySelectorAll('li').forEach((li,i)=>{if(i===index)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');});
  go.disabled=held||done||!this.#cues.length;go.textContent=live&&index===this.#cues.length-1?'Finish run':'Go to next cue';
  hold.disabled=!live&&!held;hold.textContent=held?'Resume':'Hold';reset.disabled=phase==='standby';
  root.querySelector('[role=status]').textContent=!this.#cues.length?'No cues loaded.':held?'Held at cue '+(index+1)+'.':done?'Run complete.':cue?'Current cue: '+cue.title+'.':'No cue issued.';
  this.#animation?.cancel();
  if(play&&this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: no-preference)').matches)
   this.#animation=proof.animate([{transform:'translateY(7px)',opacity:.66},{transform:'translateY(0)',opacity:1}],{duration:190,easing:'cubic-bezier(.18,.7,.25,1)'});
 }
}
if(globalThis.customElements&&!customElements.get('ll-opening-cue-register'))customElements.define('ll-opening-cue-register',OpeningCueRegister);
