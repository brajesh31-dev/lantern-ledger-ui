const text=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
export function normalizeRevealPosition(value){return Number.isFinite(value)?Math.max(0,Math.min(100,Math.round(value))):50;}
export function revealPositionAt(clientX,left,width,current=50){
 if(![clientX,left,width].every(Number.isFinite)||width<=0)return normalizeRevealPosition(current);
 return normalizeRevealPosition((clientX-left)*100/width);
}
export function normalizeLightTableImage(record,fallback='Illustration'){
 let src=text(record?.src,700);
 if(src){
  try{
   const url=new URL(src,'https://local.invalid/');
   if(/[\p{Cc}\\]/u.test(src)||src.startsWith('//')||!/^https?:$/.test(url.protocol)||url.username||url.password)src='';
  }catch{src='';}
 }
 return {label:text(record?.label,140)||fallback,src,alt:text(record?.alt,200)};
}
const css=`
:host{display:block;color:#425246;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{padding:clamp(.65rem,2.55vw,1.35rem);background:#f0eadb;border:1px solid #a9aa94}
.legend{display:flex;justify-content:space-between;gap:.3rem .6rem;align-items:end;margin:.14rem 0 .45rem}
.legend span{overflow-wrap:anywhere;font:500 clamp(.92rem,2.9vw,1.27rem) Georgia,serif}
.legend span:last-child{text-align:right;color:#79594a}
.mat{padding:.54rem;background:#dee4d3;border:1px solid #a5af99}
.stage{--reveal:50%;position:relative;isolation:isolate;aspect-ratio:1.65;min-height:148px;background:#efe3c8;border:1px solid #a1ab98;overflow:hidden;touch-action:pan-y;cursor:ew-resize}
.stage[data-drag]{user-select:none}
.layer{display:grid;place-items:center;position:absolute;inset:0;pointer-events:none}
.layer.right{background:#f0dcc3}
.layer.left{background:#e4ebd6;clip-path:inset(0 calc(100% - var(--reveal)) 0 0);z-index:1}
.layer img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}
.layer img:not([data-ready]){opacity:0}
.layer .art{position:absolute;inset:0}
.layer svg{display:block;width:100%;height:100%}
.divider{position:absolute;z-index:2;top:0;bottom:0;left:var(--reveal);width:2px;background:#396253;box-shadow:1px 0 0 #f9efd7;transform:translateX(-50%);pointer-events:none}
.divider::after{position:absolute;top:45%;left:50%;transform:translateX(-50%);content:'◂ ▸';white-space:nowrap;font:700 .72rem monospace;color:#335b4c;border:1px solid #547462;background:#f8efd9;border-radius:3px;padding:.4rem .26rem}
.stage[data-settle] .layer,.stage[data-settle] .divider{transition:clip-path 150ms ease-out,left 150ms ease-out}
.scale{display:flex;justify-content:space-between;gap:.3rem;font:700 .71rem monospace;color:#5a6e58;margin:.46rem 0 .04rem}
.range-label{display:block;font-size:.88rem;font-weight:700;margin-top:.56rem}
input{display:block;width:100%;min-height:44px;accent-color:#49735f;margin:0}
.actions{display:flex;flex-wrap:wrap;gap:.44rem}
button{min-height:44px;padding:.38rem .57rem;background:#fbf0d9;color:#3c5b4b;border:1px solid #8f9d83;border-radius:3px;font:inherit;cursor:pointer}
button[aria-pressed=true]{background:#dae4cf;border-color:#688773}
:focus-visible{outline:2px solid #3c6d58;outline-offset:2px}
output{display:block;margin:.59rem 0 0;font-size:.87rem;color:#556954;overflow-wrap:anywhere}
[hidden]{display:none!important}
@media(prefers-reduced-motion:reduce){.stage[data-settle] .layer,.stage[data-settle] .divider{transition:none}}
`;
const fallbackLeft=`<svg viewBox="0 0 450 272" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="grid" width="17" height="17" patternUnits="userSpaceOnUse"><path d="M17 0h-17v17" stroke="#abb8a0" stroke-width=".68" fill="none"/></pattern></defs><path d="M0 0h450v272H0z" fill="url(#grid)"/><path d="M63 39h324v191H63z" stroke="#a3ae94" fill="none"/><path d="M135 72h180l21 25v81l-21 22H135l-21-22V97z" fill="#ead5a8" stroke="#9c8c65" stroke-width="1.4"/><path d="M143 73v126m164-126v126M164 74v124m24-124v124m24-124v124m24-124v124m24-124v124m24-124v124" stroke="#8eaa90" stroke-width="1.5"/><circle cx="225" cy="134" r="33" fill="none" stroke="#a26c56"/><path d="M68 215h46m-46 5h28M337 56h43m-21 6h21" stroke="#819d85"/></svg>`;
const fallbackRight=`<svg viewBox="0 0 450 272" preserveAspectRatio="none" aria-hidden="true"><path d="M45 38h360v196H45z" stroke="#be9e84" fill="none"/><ellipse cx="228" cy="222" rx="85" ry="12" fill="#ac886e" opacity=".47"/><path d="M225 34v31m0 127v24" stroke="#6f5748" stroke-width="2"/><path d="M175 64q-37 14-40 62 2 52 37 67h106q36-16 37-67-3-48-39-62z" fill="#d6a078" stroke="#8b624e" stroke-width="2"/><g fill="none" stroke="#a57655" stroke-width="1.5"><path d="M184 66q-43 63-1 124m24-124q-17 63 0 124m36-124q18 63 0 124m23-124q43 63 1 124M146 101q78 22 158 0m-169 30q90 22 179 0m-166 31q78 13 153 0"/></g><path d="M174 64h102m-103 129h104" stroke="#725342" stroke-width="5"/></svg>`;
const Base=globalThis.HTMLElement??class {};
export class LightTableCompare extends Base {
 #left=normalizeLightTableImage({label:'Left illustration'},'Left illustration');
 #right=normalizeLightTableImage({label:'Right illustration'},'Right illustration');
 #position=50;#applied=50;#drag=null;#stage;#input;#labels;#layers;#images;#status;#buttons;#art;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${css}</style><section aria-label="Light Table Compare"><div class="legend"><span></span><span></span></div><div class="mat"><div class="stage" role="group" aria-label="Illustration plate"><div class="layer right"><span class="art">${fallbackRight}</span><img decoding="async"></div><div class="layer left"><span class="art">${fallbackLeft}</span><img decoding="async"></div><span class="divider" aria-hidden="true"></span></div><p class="scale" aria-hidden="true"><span>0 · RIGHT</span><span>50 · SPLIT</span><span>100 · LEFT</span></p></div><label class="range-label" for="reveal">Reveal position</label><input id="reveal" type="range" min="0" max="100" step="1" value="50"><div class="actions"><button type="button">Show left</button><button type="button">Split evenly</button><button type="button">Show right</button></div><output aria-label="Light table status" aria-live="polite"></output></section>`;
  const q=s=>root.querySelector(s);
  this.#stage=q('.stage');this.#input=q('input');this.#labels=[...root.querySelectorAll('.legend span')];this.#layers=[q('.layer.left'),q('.layer.right')];this.#images=this.#layers.map(layer=>layer.querySelector('img'));this.#art=this.#layers.map(layer=>layer.querySelector('.art'));this.#status=q('output');this.#buttons=[...root.querySelectorAll('button')];
  this.#input.addEventListener('input',()=>{this.#position=normalizeRevealPosition(this.#input.valueAsNumber);this.#draw();});
  this.#input.addEventListener('change',()=>{this.#position=normalizeRevealPosition(this.#input.valueAsNumber);this.#commit('slider');});
  this.#buttons.forEach((button,i)=>button.addEventListener('click',()=>{this.#release();this.#position=[100,50,0][i];this.#commit('stop',true);}));
  this.#stage.addEventListener('pointerdown',e=>this.#start(e));
  this.#stage.addEventListener('pointermove',e=>this.#move(e));
  this.#stage.addEventListener('pointerup',e=>this.#finish(e));
  for(const event of ['pointercancel','lostpointercapture'])this.#stage.addEventListener(event,e=>{if(e.pointerId===this.#drag?.id)this.#rollback();});
  this.#images.forEach((img,i)=>{
   img.addEventListener('load',()=>{img.setAttribute('data-ready','');this.#art[i].hidden=true;});
   img.addEventListener('error',()=>{img.removeAttribute('data-ready');this.#art[i].hidden=false;});
  });
  this.#draw();
 }
 connectedCallback(){
  for(const key of ['left','right','position'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}
  this.ownerDocument.defaultView?.addEventListener('keydown',this.#escape);
  this.ownerDocument.defaultView?.addEventListener('blur',this.#rollback);
 }
 disconnectedCallback(){
  this.#rollback();this.ownerDocument.defaultView?.removeEventListener('keydown',this.#escape);
  this.ownerDocument.defaultView?.removeEventListener('blur',this.#rollback);
 }
 get left(){return Object.freeze({...this.#left});}
 set left(record){this.#left=normalizeLightTableImage(record,'Left illustration');this.#image(0,this.#left);this.#draw(false,true);}
 get right(){return Object.freeze({...this.#right});}
 set right(record){this.#right=normalizeLightTableImage(record,'Right illustration');this.#image(1,this.#right);this.#draw(false,true);}
 get position(){return this.#position;}
 set position(value){this.#release();this.#position=normalizeRevealPosition(value);this.#applied=this.#position;this.#draw(false,true);}
 get value(){return Object.freeze({position:this.#position,left:this.left,right:this.right});}
 #image(i,record){
  const img=this.#images[i];img.alt=record.alt;
  if(record.src===img.getAttribute('src'))return;
  img.removeAttribute('data-ready');this.#art[i].hidden=false;
  if(record.src)img.src=record.src;else img.removeAttribute('src');
 }
 #draw(settle=false,status=false){
  this.#labels[0].textContent=this.#left.label;this.#labels[1].textContent=this.#right.label;
  this.#stage.toggleAttribute('data-settle',settle);
  this.#stage.style.setProperty('--reveal',`${this.#position}%`);
  this.#input.value=String(this.#position);
  const message=`${this.#position}% ${this.#left.label}, ${100-this.#position}% ${this.#right.label}.`;
  this.#input.setAttribute('aria-valuetext',message);
  if(status||!this.#status.textContent)this.#status.textContent=message;
  this.#buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(this.#position===[100,50,0][i])));
  this.#layers[0].setAttribute('aria-hidden',String(this.#position===0));this.#layers[1].setAttribute('aria-hidden',String(this.#position===100));
 }
 #commit(source,settle=false){
  this.#draw(settle,true);
  if(this.#position===this.#applied)return;
  this.#applied=this.#position;
  this.dispatchEvent(new CustomEvent('lighttablecomparechange',{detail:Object.freeze({...this.value,source}),bubbles:true,composed:true}));
 }
 #start(e){if(e.isPrimary&&e.button===0&&!this.#drag)this.#drag={id:e.pointerId,x:e.clientX,y:e.clientY,captured:false};}
 #move(e){
  const g=this.#drag;if(!g||e.pointerId!==g.id)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.captured){
   if(Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)){this.#release();return;}
   if(Math.abs(dx)<6||Math.abs(dx)<=Math.abs(dy))return;
   try{this.#stage.setPointerCapture(e.pointerId);}catch{this.#rollback();return;}
   g.captured=true;this.#stage.setAttribute('data-drag','');
  }
  this.#at(e.clientX);this.#draw();
 }
 #finish(e){
  const g=this.#drag;if(!g||e.pointerId!==g.id)return;
  this.#release();
  if(!g.captured&&Math.abs(e.clientY-g.y)>8)return;
  this.#at(e.clientX);this.#commit('plate');
 }
 #at(x){const bounds=this.#stage.getBoundingClientRect();this.#position=revealPositionAt(x,bounds.left,bounds.width,this.#position);}
 #release(){
  const id=this.#drag?.id;this.#drag=null;this.#stage.removeAttribute('data-drag');
  if(id!==undefined&&this.#stage.hasPointerCapture(id))this.#stage.releasePointerCapture(id);
 }
 #escape=e=>{if(e.key==='Escape'&&this.#drag){e.preventDefault();this.#rollback();}};
 #rollback=()=>{if(!this.#drag)return;this.#release();this.#position=this.#applied;this.#draw(true,true);};
}
if(globalThis.customElements&&!customElements.get('ll-light-table-compare'))customElements.define('ll-light-table-compare',LightTableCompare);
