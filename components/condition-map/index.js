export const REGIONS = Object.freeze([
  Object.freeze({id:'upper-collar',label:'Upper collar',x:50,y:24}),
  Object.freeze({id:'paper-body',label:'Paper body',x:37,y:52}),
  Object.freeze({id:'folded-seam',label:'Folded seam',x:75,y:55}),
  Object.freeze({id:'lower-tie',label:'Lower tie',x:50,y:85}),
]);
export const STATES = Object.freeze({
  unexamined:'Not examined', stable:'Stable', monitor:'Monitor', attention:'Attention needed',
});
export function nearestRegion(x,y) {
  if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>100||y<0||y>100)return null;
  let nearest=REGIONS[0], distance=Infinity;
  for(const region of REGIONS){
    const next=(region.x-x)**2+(region.y-y)**2;
    if(next<distance){nearest=region;distance=next;}
  }
  return nearest.id;
}
export function normalizeState(value) {
  return typeof value==='string'&&Object.hasOwn(STATES,value)?value:'unexamined';
}
export function normalizeNote(value) {
  return typeof value==='string'?value.replace(/[\n\r\t]+/g,' ').slice(0,120):'';
}
export function normalizeObjectId(value) {
  return typeof value==='string' && value.trim()
    ? value.trim().replace(/[\u0000-\u001f\u007f]/g,'').slice(0,64) || 'LL-C01'
    : 'LL-C01';
}

const art = `
<svg viewBox="0 0 300 300" aria-hidden="true" preserveAspectRatio="none">
 <defs>
  <pattern id="p" width="21" height="17" patternUnits="userSpaceOnUse"><path d="M2 3h1m10 9h1m3-6h1" stroke="#82624d" opacity=".30"/></pattern>
  <pattern id="weave" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M1 0v9m4-5H0" stroke="#9c6150" opacity=".22" stroke-width=".7"/></pattern>
  <linearGradient id="paper" x1="0" x2="100%" y2="7%">
   <stop stop-color="#965443"/><stop offset=".24" stop-color="#c8785c"/><stop offset=".53" stop-color="#e8b286"/><stop offset=".76" stop-color="#c97c60"/><stop offset="1" stop-color="#985244"/>
  </linearGradient>
  <radialGradient id="baseShadow"><stop stop-color="#594033" stop-opacity=".26"/><stop offset="1" stop-color="#594033" stop-opacity="0"/></radialGradient>
  <path id="form" d="M120 75c-30 13-62 42-62 81 0 38 27 65 56 78 17 9 55 9 72 0 29-13 56-40 56-78 0-39-32-68-62-81Z"/>
  <clipPath id="lantern"><use href="#form"/></clipPath>
 </defs>
 <rect width="300" height="300" fill="#f3e7cf"/><rect width="300" height="300" fill="url(#p)"/>
 <path d="M23 28V23h5m244 0h5v5M23 272v5h5m244 0h5v-5" fill="none" stroke="#917d62" stroke-width=".75"/>
 <ellipse cx="150" cy="263" rx="100" ry="21" fill="url(#baseShadow)"/>
 <path d="M150 35c-1 17 4 17 0 34" fill="none" stroke="#6a5140" stroke-width="2.1"/>
 <use href="#form" fill="url(#paper)" stroke="#694436" stroke-width="1.7"/>
 <g clip-path="url(#lantern)" fill="none" stroke="#714239" stroke-width=".9" opacity=".72">
  <path d="M126 75C64 126 67 189 122 238m17-163c-37 53-37 108-5 164m14-164c-16 49-16 107-4 165m17-165c18 52 17 110 1 165m10-165c37 53 37 106 3 164m4-164c59 49 58 112 2 163"/>
  <path d="M81 102q69 23 138 0M69 118q81 23 162 0M58 136q92 24 184 0M56 153q94 28 188 0M58 171q92 29 184 0M64 189q86 27 172 0M76 206q74 27 148 0M93 222q57 20 114 0"/>
  <path d="M61 82h180v163H61z" fill="url(#weave)" stroke="none"/>
 </g>
 <path d="M191 91q65 67 8 133" fill="none" stroke="#ead2ad" stroke-dasharray="3 3" stroke-width="2.2"/>
 <ellipse cx="150" cy="73" rx="34" ry="6" fill="#534439" stroke="#372f2a"/><path d="M119 72q31 6 62 0" fill="none" stroke="#9d7c5d"/>
 <ellipse cx="150" cy="238" rx="36" ry="7" fill="#594338" stroke="#392f2b"/><path d="M116 237q34 8 68 0" fill="none" stroke="#99795a"/>
 <path d="M150 244v13m0-1-5 12m5-12 5 12m-5-12v13" fill="none" stroke="#823e31" stroke-width="2"/>
 <circle cx="150" cy="255" r="3" fill="#884f3b"/>
</svg>`;

const style = `
:host{display:block;--ink:#2d4940;--rust:#874839;--paper:#fbf3df;--rule:#a99778;--soft:#e5e9d9;color:var(--ink);font:1rem/1.5 system-ui,sans-serif}
*{box-sizing:border-box} [hidden]{display:none!important}
.shell{display:grid;grid-template-columns:minmax(0,1.13fr) minmax(0,.87fr);border-block:1px solid var(--rule);background:var(--paper);align-items:start}
.plate,.review{min-width:0;padding:clamp(.82rem,2.5vw,1.55rem)}
.plate{background:#e9e7d4;} .review{border-inline-start:1px solid var(--rule);align-self:stretch}
.kicker,.step,.caption,.legend{font:.72rem/1.4 ui-monospace,monospace;letter-spacing:.045em}
.kicker{color:var(--rust);margin:0 0 .55rem;text-transform:uppercase}
.graphic{position:relative;aspect-ratio:1;background:#f3e7cf;cursor:crosshair;touch-action:pan-y;isolation:isolate}
.graphic svg{width:100%;height:100%;display:block}
.dot{position:absolute;transform:translate(-50%,-50%);width:1.64rem;height:1.64rem;display:grid;place-items:center;border:1px solid #5b5240;border-radius:50%;background:#f7ebcf;color:#47372a;box-shadow:0 1px 3px #5540364d;pointer-events:none;font:700 .67rem ui-monospace,monospace;transition:background-color .15s,outline-color .15s}
.dot.current{outline:1px solid #563c35;outline-offset:3px;background:#315349;color:#fff6df}
.callout{position:absolute;z-index:2;inset-inline-start:clamp(3.55rem,var(--anchor-x),calc(100% - 3.55rem));inset-block-start:var(--anchor-y);inline-size:max-content;max-inline-size:7.1rem;transform:translate(-50%,calc(-100% - 1.55rem));display:grid;gap:.08rem;justify-items:center;background:#fcf2dc;border-block-start:2px solid #376051;padding:.22rem .36rem;box-shadow:0 2px 4px #51403032;font-size:.67rem;line-height:1.2;pointer-events:none}
.callout::after{content:'';position:absolute;inset-block-start:100%;inset-inline-start:50%;block-size:.6rem;border-inline-start:1px solid #5b493a}
.callout span:first-child{font-weight:700}.callout span:last-child{text-align:center;color:#6d493d}
.callout.below{transform:translate(-50%,1.56rem)}.callout.below::after{inset-block-start:auto;inset-block-end:100%}
.dot[data-state="monitor"]{border-style:dashed}.dot[data-state="attention"]{border-width:3px}
.caption{margin:.55rem 0 0;color:#4f5b47}
.step{margin:0 0 .35rem;color:var(--rust)}
ul{display:grid;grid-template-columns:1fr;gap:0;list-style:none;padding:0;margin:0 0 .75rem;border-block-start:1px solid #c1ac89}
li{min-width:0}
button,input,select,textarea{font:inherit;color:inherit}
button{min-height:2.75rem;background:#f5ead4;border:1px solid #99886e;padding:.43rem .65rem;cursor:pointer;text-align:left;line-height:1.25}
button:hover{background:#eee3c9} button:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #42689a;outline-offset:3px}
li button{width:100%;min-height:2.76rem;display:flex;align-items:center;justify-content:space-between;gap:.35rem;border:0;border-block-end:1px solid #c1ac89;background:transparent;padding:.42rem .48rem}
li button small{text-align:end}
li button[aria-pressed="true"]{background:#e4ead9;border-block-end-color:#879d84;box-shadow:inset 3px 0 #436357}
small{font-size:.72rem;color:#5a5148}
fieldset{border:0;min-width:0;padding:.55rem 0 0;margin:0}
legend{padding:0;font:1.36rem Georgia,serif;color:#344c43}
.form-label{display:block;font-weight:650;font-size:.82rem;margin:.38rem 0 .19rem}
select,textarea{width:100%;min-height:2.75rem;background:#fcf7e9;border:1px solid #9f8f73;padding:.36rem .48rem}
textarea{display:block;resize:vertical;min-height:3.4rem}
.hint{font-size:.73rem;margin:.15rem 0 .48rem;color:#544c42}
.review-actions{display:flex;flex-wrap:wrap;gap:.36rem;margin:.35rem 0 .75rem}.review-actions button[aria-disabled="true"]{color:#6b6051;background:transparent;border-color:#bbab8e;cursor:default}
.apply{background:#36584b;color:#fff7e2;border-color:#284537}.apply:hover{background:#294d40}
.foot{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .65rem}
.download{background:transparent;border-color:#a79374;color:#385849;font-weight:650}
.download:hover{background:#ebe1c9}
output{font-size:.76rem;min-height:1.2rem;color:#47584b}
@media(max-width:41rem){.shell{grid-template-columns:1fr}.plate{border-block-end:1px solid var(--rule)}.review{border-inline-start:0}.graphic{max-width:26rem;margin-inline:auto}}
@media(prefers-reduced-motion:reduce){.dot{transition:none}}
@media(forced-colors:active){.dot.current,li button[aria-pressed="true"]{outline:2px solid Highlight}}
`;
const Base=globalThis.HTMLElement??class{};
export class ConditionMap extends Base {
  #id='LL-C01';
  #selected=REGIONS[0].id;
  #data=new Map(REGIONS.map(r=>[r.id,{state:'unexamined',note:''}]));
  #root;
  #buttons;
  #dots;
  #graphic;
  #state;
  #note;
  #regionName;
  #status;
  #callout;
  #apply;
  #cancel;
  #dirty=false;
  constructor(){
    super();
    this.#root=this.attachShadow({mode:'open'});
    this.#root.innerHTML=`<style>${style}</style>
    <section class="shell" aria-label="Condition Map">
     <div class="plate">
      <div class="graphic" role="img" aria-label="Sorrel lantern condition graphic. Use the named region buttons to operate it without pointing.">${art}
       ${REGIONS.map((r,i)=>`<span aria-hidden="true" class="dot" style="left:${r.x}%;top:${r.y}%">${String(i+1).padStart(2,'0')}</span>`).join('')}
       <div class="callout" aria-hidden="true"><span></span><span></span></div>
      </div><p class="caption"><span class="object-id">LL-C01</span> · SORREL LANTERN</p>
     </div>
     <div class="review"><p class="step">INSPECTION REGIONS</p>
      <ul aria-label="Condition regions">${REGIONS.map((r,i)=>`<li><button type="button" aria-pressed="false"><span>${r.label}</span><small aria-hidden="true"></small></button></li>`).join('')}</ul>
      <fieldset><legend><span class="region-name"></span> review</legend>
       <label class="form-label" for="review">Review state</label><select id="review">${Object.entries(STATES).map(([value,label])=>`<option value="${value}">${label}</option>`).join('')}</select>
       <label class="form-label" for="note">Review note</label><textarea id="note" maxlength="120" rows="2" aria-describedby="note-help"></textarea>
       <p class="hint" id="note-help">Optional · 120 characters. Apply changes before exporting.</p>
       <div class="review-actions"><button class="apply" type="button" aria-disabled="true">Apply review</button><button class="cancel" type="button" aria-disabled="true">Cancel edits</button></div>
      </fieldset>
      <div class="foot"><button class="download" type="button">Download condition JSON</button><output aria-live="polite"></output></div>
     </div>
    </section>`;
    this.#buttons=[...this.#root.querySelectorAll('li button')];
    this.#dots=[...this.#root.querySelectorAll('.dot')];
    this.#graphic=this.#root.querySelector('.graphic');
    this.#state=this.#root.querySelector('#review');
    this.#note=this.#root.querySelector('#note');
    this.#regionName=this.#root.querySelector('.region-name');
    this.#status=this.#root.querySelector('output');
    this.#callout=this.#root.querySelector('.callout');
    this.#apply=this.#root.querySelector('.apply');
    this.#cancel=this.#root.querySelector('.cancel');
    this.#buttons.forEach((button,i)=>button.addEventListener('click',()=>this.#select(REGIONS[i].id,'button')));
    this.#graphic.addEventListener('click',event=>{
      const box=this.#graphic.getBoundingClientRect();
      if(!box.width||!box.height)return;
      const id=nearestRegion(100*(event.clientX-box.left)/box.width,100*(event.clientY-box.top)/box.height);
      if(id)this.#select(id,'map');
    });
    this.#state.addEventListener('change',()=>this.#draft());
    this.#note.addEventListener('input',()=>this.#draft());
    this.#apply.addEventListener('click',()=>this.#review());
    this.#cancel.addEventListener('click',()=>this.#discard());
    this.#root.querySelector('fieldset').addEventListener('keydown',event=>{
      if(event.key==='Escape'&&this.#dirty){event.preventDefault();this.#discard();}
    });
    this.#root.querySelector('.download').addEventListener('click',()=>this.#download());
    this.#render();
  }
  get objectId(){return this.#id;}
  set objectId(value){this.#id=normalizeObjectId(value);this.#root.querySelector('.object-id').textContent=this.#id;}
  get value(){
    const regions=Object.freeze(REGIONS.map(({id,label})=>{
      const {state,note}=this.#data.get(id);
      return Object.freeze({id,label,state,note});
    }));
    return Object.freeze({objectId:this.#id,selectedRegion:this.#selected,regions});
  }
  get exportText(){return JSON.stringify(this.value,null,2)+'\n';}
  #select(id,source){
    if(id===this.#selected)return;
    const discarded=this.#dirty;
    this.#selected=id;
    this.#render();
    this.#status.textContent=this.#regionName.textContent+' selected.'+(discarded?' Previous draft discarded.':'');
    this.#emit('select',source);
  }
  #draft(){
    const data=this.#data.get(this.#selected);
    const dirty=data.state!==normalizeState(this.#state.value)||data.note!==normalizeNote(this.#note.value);
    if(dirty!==this.#dirty)this.#status.textContent=dirty?'Unapplied changes.':'Draft matches the saved review.';
    this.#setDirty(dirty);
  }
  #setDirty(dirty){
    this.#dirty=dirty;
    this.#apply.setAttribute('aria-disabled',String(!dirty));
    this.#cancel.setAttribute('aria-disabled',String(!dirty));
  }
  #discard(){
    if(!this.#dirty)return;
    this.#render();
    this.#status.textContent='Edits cancelled. '+this.#regionName.textContent+' is unchanged.';
  }
  #review(){
    if(!this.#dirty)return;
    const data=this.#data.get(this.#selected);
    data.state=normalizeState(this.#state.value);
    data.note=normalizeNote(this.#note.value);
    this.#render();
    this.#status.textContent=this.#regionName.textContent+': '+STATES[data.state]+'. Review applied.';
    if(!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      const marker=this.#dots[REGIONS.findIndex(r=>r.id===this.#selected)];
      marker.getAnimations().forEach(animation=>animation.cancel());
      marker.animate([
        {transform:'translate(-50%,-50%) scale(.91)'},
        {transform:'translate(-50%,-50%) scale(1.07)',offset:.47},
        {transform:'translate(-50%,-50%) scale(1)'},
      ],{duration:235,easing:'ease-out'});
    }
    this.#emit('review','form');
  }
  #render(){
    REGIONS.forEach((r,i)=>{
      const current=r.id===this.#selected,state=this.#data.get(r.id).state, andState=STATES[state];
      const stateLabel=this.#buttons[i].querySelector('small');
      this.#buttons[i].setAttribute('aria-pressed',String(current));
      this.#buttons[i].setAttribute('aria-description',andState);
      stateLabel.textContent=andState;
      this.#dots[i].classList.toggle('current',current);
      this.#dots[i].dataset.state=state;
      if(current)this.#regionName.textContent=r.label;
    });
    const record=this.#data.get(this.#selected);
    this.#state.value=record.state;
    this.#note.value=record.note;
    this.#setDirty(false);
    const region=REGIONS.find(item=>item.id===this.#selected);
    this.#callout.style.setProperty('--anchor-x',region.x+'%');
    this.#callout.style.setProperty('--anchor-y',region.y+'%');
    this.#callout.classList.toggle('below',region.y<32);
    this.#callout.firstElementChild.textContent=region.label;
    this.#callout.lastElementChild.textContent=STATES[record.state];
  }
  #emit(action,source){
    this.dispatchEvent(new CustomEvent('conditionmapchange',{
      bubbles:true,composed:true,detail:Object.freeze({value:this.value,action,source}),
    }));
  }
  #download(){
    const safe=this.#id.replace(/[^a-z\d-]+/gi,'-').replace(/^-+|-+$/g,'')||'specimen';
    const url=URL.createObjectURL(new Blob([this.exportText],{type:'application/json'}));
    const a=document.createElement('a');
    a.download=safe+'-condition.json';a.href=url;
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    this.#status.textContent=this.#dirty?'Committed report downloaded. Unapplied edits were not included.':'Condition report downloaded.';
  }
}
if(globalThis.customElements&&!customElements.get('ll-condition-map')) customElements.define('ll-condition-map',ConditionMap);
