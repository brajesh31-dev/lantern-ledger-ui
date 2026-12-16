const text=(value,limit)=>typeof value==='string'?value.trim().slice(0,limit):'';
const hues=['apricot','petal','celadon','ink','honey','plum'];
const imageSrc=(value)=>{
 const src=text(value,700);
 if(!src||/[\p{Cc}\\]/u.test(src)||src.startsWith('//'))return '';
 try{const parsed=new URL(src,'https://local.invalid/');return /^https?:$/.test(parsed.protocol)&&!parsed.username&&!parsed.password?src:'';}catch{return '';}
};
export function normalizeLanternRecords(values){
 const seen=new Set();
 return (Array.isArray(values)?values.slice(0,48):[]).flatMap(record=>{
  const id=text(record?.id,80),title=text(record?.title,140),category=text(record?.category,90);
  if(!id||!title||!category||seen.has(id))return [];
  seen.add(id);
  return [{id,title,category,description:text(record.description,650),image:imageSrc(record.image),alt:text(record.alt,160),
   hue:hues.includes(record.hue)?record.hue:hues[(seen.size-1)%hues.length]}];
 });
}
export function filterLanternRecords(records,category=''){
 const valid=normalizeLanternRecords(records);
 return category?valid.filter(record=>record.category===category):valid;
}
const css=`
:host{display:block;color:#35453d;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{background:#f1ebd9;border:1px solid #b1a58f;padding:clamp(.65rem,2.5vw,1.35rem)}
fieldset{padding:0;margin:0;border:0;min-width:0}
legend{font-size:.84rem;font-weight:700;padding:0;margin:0 0 .35rem}
.categories{display:flex;gap:.35rem .42rem;flex-wrap:wrap;align-items:stretch}
label{min-height:44px;display:inline-flex;align-items:center;gap:.35rem;padding:.32rem .45rem;background:#f9f0dc;border:1px solid #a99d83;border-radius:2px;font-size:.84rem;overflow-wrap:anywhere}
label[data-active]{background:#e2e8d5;border-color:#7f987f}
input{width:1rem;height:1rem;margin:0;accent-color:#5c826a;flex:none}
label small{font:700 .68rem monospace;color:#875841}
:focus-visible{outline:2px solid #486f5d;outline-offset:2px}
.head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:.22rem 1rem;margin:.7rem 0 .42rem}
h3{font:500 1.36rem Georgia,serif;margin:0;overflow-wrap:anywhere}
output{color:#625745;font-size:.84rem;overflow-wrap:anywhere}
.grid{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:.48rem}
.card{min-width:0;position:relative}
.tile{display:grid;grid-template-rows:1fr auto;grid-template-columns:minmax(0,1fr);color:inherit;background:#efe2cb;width:100%;height:100%;padding:0;border:1px solid #9e927e;text-align:left;min-width:0;cursor:pointer;font:inherit}
.tile:hover{border-color:#715e55}
.tile:focus-visible{z-index:2;position:relative}
.plate{--tone:#ead7bd;--body:#bd7857;position:relative;display:grid;place-items:center;aspect-ratio:1.45;background:var(--tone);border-bottom:1px solid #a5988270;min-height:5.5rem;overflow:hidden}
.plate[data-hue=petal]{--tone:#eedbcc;--body:#c68973}
.plate[data-hue=celadon]{--tone:#dde5d1;--body:#8aa68b}
.plate[data-hue=ink]{--tone:#dae4e4;--body:#7391a6}
.plate[data-hue=honey]{--tone:#efe1c0;--body:#c9a260}
.plate[data-hue=plum]{--tone:#ecd8d3;--body:#a56569}
.plate img{display:block;height:100%;width:auto;max-width:100%;object-fit:contain;position:absolute;inset:0;margin:auto;pointer-events:none}
.plate img:not([src]){display:none}
.tile .plate img:not([data-ready]){opacity:0}
.accession{position:absolute;left:.38rem;top:.32rem;font:700 .62rem monospace;color:#625341;z-index:1;overflow-wrap:anywhere;max-width:90%}
.tile .caption{display:grid;gap:.16rem;padding:.4rem .45rem .46rem;overflow-wrap:anywhere}
.caption strong{font:500 clamp(.91rem,2.8vw,1.2rem)/1.2 Georgia,serif}
.caption small{font-size:.71rem;color:#665742}
.fallback{display:grid;place-items:center;position:absolute;inset:0}
.fallback svg{width:56%;height:82%;overflow:visible}
.fallback .body{fill:var(--body)}
.empty{margin:.35rem 0;color:#625647;font-size:.88rem}
dialog{width:min(47rem,calc(100% - 1.2rem));max-height:calc(100dvh - 1.5rem);padding:0;border:1px solid #9a8b72;background:#f9efda;color:#3b4b3f;overflow:auto}
dialog::backdrop{background:#51483e69}
.detail{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.72rem;padding:.72rem}
.detail .plate{aspect-ratio:1.1;border:1px solid #a59980;min-height:7.8rem}
.detail .id{font:700 .75rem monospace;color:#865348;letter-spacing:.08em;margin:.25rem 0}
.detail h3{font-size:clamp(1.45rem,5vw,2.15rem)}
.detail p{margin:.42rem 0;font-size:.91rem;overflow-wrap:anywhere}
.detail .position{font:700 .72rem monospace;color:#5a6e56}
.actions{display:flex;flex-wrap:wrap;gap:.35rem;margin:.44rem 0 0}
.actions button{min-height:44px;padding:.34rem .45rem;border:1px solid #8c9b84;background:#f8eed8;color:#405a49;border-radius:3px;font:inherit;font-size:.79rem}
.actions button[aria-disabled=true]{opacity:.55}
[hidden]{display:none!important}
@media(max-width:462px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.detail{grid-template-columns:minmax(0,1fr);gap:.42rem}.detail .plate{aspect-ratio:1.7}}
`;
const fallback=`<svg viewBox="0 0 126 116" aria-hidden="true"><path d="M63 1v19m0 78v17" stroke="#695848" stroke-width="2"/><path class="body" d="M39 22q-29 11-29 38 0 26 28 37h50q27-12 27-37 0-26-27-38z" stroke="#715647" stroke-width="2"/><path d="M39 21h49m-50 77h51" stroke="#5e4d3e" stroke-width="4"/><g fill="none" stroke="#805c49" opacity=".7"><path d="M51 23q-23 35-1 73m9-73q-8 37 0 74m10-74q8 37 0 74m9-74q23 35 0 73M21 40q38 14 83 0M12 58q51 15 102 0M18 77q43 14 89 0"/></g></svg>`;
const Base=globalThis.HTMLElement??class {};
export class LanternContactSheet extends Base {
 #records=[];#category='';#openId=null;#categories;#items;#status;#empty;#dialog;#detailPlate;#detailImg;#detailFallback;#judul;#caption;#detailId;#position;#buttons;
 #cards=new Map();#anims=new Map();#dialogAnimation;#opener;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${css}</style><section aria-label="Lantern Contact Sheet"><fieldset><legend>Lantern categories</legend><div class="categories"></div></fieldset><div role="region" aria-label="Lantern results"><div class="head"><h3>Contact sheet</h3><output aria-live="polite" aria-label="Lantern gallery status"></output></div><ul class="grid" role="list"></ul><p class="empty" hidden>No lanterns available.</p></div><dialog aria-label="Lantern details"><div class="detail"><div class="plate"><img decoding="async" alt="" hidden><div class="fallback">${fallback}</div></div><div><p class="id"></p><h3></h3><p class="caption"></p><p class="position" aria-live="polite"></p><div class="actions"><button type="button">Previous lantern</button><button type="button">Next lantern</button><button type="button" autofocus>Close details</button></div></div></div></dialog></section>`;
  const q=s=>root.querySelector(s);
  this.#categories=q('.categories');this.#items=q('.grid');this.#status=q('output');this.#empty=q('.empty');this.#dialog=q('dialog');
  this.#detailPlate=q('.detail .plate');this.#detailImg=q('.detail img');this.#detailFallback=q('.detail .fallback');this.#judul=q('.detail h3');this.#caption=q('.detail .caption');this.#detailId=q('.detail .id');this.#position=q('.detail .position');this.#buttons=[...root.querySelectorAll('.actions button')];
  this.#categories.addEventListener('change',e=>{
   if(!e.target.matches('input[type=radio]')||!e.target.checked||this.#category===e.target.value)return;
   this.#category=e.target.value;if(this.#dialog.open)this.#close(false,false);
   this.#draw(true);this.#emit('filter');
  });
  this.#items.addEventListener('click',e=>{const button=e.target.closest('button[data-id]');if(button)this.#open(button.dataset.id,button);});
  this.#buttons[0].addEventListener('click',()=>this.#step(-1));
  this.#buttons[1].addEventListener('click',()=>this.#step(1));
  this.#buttons[2].addEventListener('click',()=>this.#close(true,true));
  this.#dialog.addEventListener('cancel',e=>{e.preventDefault();this.#close(true,true);});
  this.#dialog.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();this.#step(e.key==='ArrowRight'?1:-1);}
  });
  this.#detailImg.addEventListener('load',()=>{if(this.#openId){this.#detailImg.hidden=false;this.#detailFallback.hidden=true;}});
  this.#detailImg.addEventListener('error',()=>{this.#detailImg.hidden=true;this.#detailFallback.hidden=false;});
  this.#markets();this.#draw();
 }
 connectedCallback(){for(const key of ['records','category'])if(Object.hasOwn(this,key)){const value=this[key];delete this[key];this[key]=value;}}
 disconnectedCallback(){this.#cancelMotion();if(this.#dialog.open)this.#close(false,false);}
 get records(){return this.#records.map(item=>({...item}));}
 set records(values){
  const prior=this.shadowRoot.activeElement?.dataset.id;this.#cancelMotion();if(this.#dialog.open)this.#close(false,false);
  this.#records=normalizeLanternRecords(values);if(!this.#records.some(record=>record.category===this.#category))this.#category='';
  this.#cards.clear();this.#items.replaceChildren();this.#markets();this.#draw();
  if(prior)(this.#cards.get(prior)?.button??this.#categories.querySelector('input:checked'))?.focus({preventScroll:true});
 }
 get category(){return this.#category;}
 set category(value){
  const category=this.#records.some(record=>record.category===value)?value:'';
  if(category===this.#category)return;
  const prior=this.shadowRoot.activeElement?.dataset.id;
  if(this.#dialog.open)this.#close(false,false);
  this.#category=category;this.#draw();
  if(prior&&!this.#cards.get(prior)?.element.isConnected)this.#categories.querySelector('input:checked')?.focus({preventScroll:true});
 }
 get value(){return Object.freeze({category:this.#category,records:Object.freeze(this.#visible().map(record=>Object.freeze({...record}))),openId:this.#openId});}
 #visible(){return this.#records.filter(record=>!this.#category||record.category===this.#category);}
 #motion(){return !this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;}
 #cancelMotion(){this.#dialogAnimation?.cancel();for(const animation of this.#anims.values())animation.cancel();this.#anims.clear();}
 #markets(){
  const doc=this.ownerDocument,count=new Map([['',this.#records.length]]);
  for(const record of this.#records)count.set(record.category,(count.get(record.category)||0)+1);
  this.#categories.replaceChildren(...[...count].map(([category,n])=>{
   const label=doc.createElement('label'),input=doc.createElement('input'),name=doc.createElement('span'),total=doc.createElement('small');
   input.type='radio';input.name='lantern-categories';input.value=category;name.textContent=category||'All';total.textContent=String(n);total.setAttribute('aria-hidden','true');
   label.append(input,name,total);return label;
  }));
 }
 #card(item){
  const doc=this.ownerDocument,element=doc.createElement('li');element.className='card';element.dataset.recordId=item.id;
  const button=doc.createElement('button');button.className='tile';button.type='button';button.dataset.id=item.id;button.setAttribute('aria-label',`View ${item.title}`);
  const plate=doc.createElement('span');plate.className='plate';plate.dataset.hue=item.hue;
  const id=doc.createElement('small');id.className='accession';id.textContent=item.id.toUpperCase();
  const art=doc.createElement('span');art.className='fallback';art.innerHTML=fallback;art.setAttribute('aria-hidden','true');plate.append(id,art);
  if(item.image){
   const image=doc.createElement('img');image.alt='';image.decoding='async';image.loading='lazy';image.addEventListener('load',()=>{image.setAttribute('data-ready','');art.hidden=true;});image.addEventListener('error',()=>{image.removeAttribute('data-ready');art.hidden=false;});image.src=item.image;plate.append(image);
  }
  const caption=doc.createElement('span');caption.className='caption';
  const title=doc.createElement('strong');title.textContent=item.title;
  const category=doc.createElement('small');category.textContent=item.category;caption.append(title,category);button.append(plate,caption);element.append(button);return {element,button};
 }
 #draw(animate=false){
  const shown=this.#visible(),ids=new Set(shown.map(item=>item.id)),allow=animate&&this.#motion(),previous=allow?new Map([...this.#items.children].map(node=>[node,node.getBoundingClientRect()])):null;
  for(const label of this.#categories.children){const input=label.querySelector('input');input.checked=input.value===this.#category;label.toggleAttribute('data-active',input.checked);}
  for(const node of [...this.#items.children])if(!ids.has(node.dataset.recordId)){
   this.#anims.get(node)?.cancel();this.#anims.delete(node);
   if(previous){
    const ghost=node.cloneNode(true),r=previous.get(node);ghost.setAttribute('aria-hidden','true');ghost.inert=true;ghost.style.cssText=`position:fixed;z-index:3;pointer-events:none;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;
    this.shadowRoot.append(ghost);
    const animation=ghost.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(-7px)',opacity:0}],{duration:150,easing:'ease-out'});this.#anims.set(ghost,animation);
    const remove=()=>{ghost.remove();this.#anims.delete(ghost);};animation.onfinish=remove;animation.oncancel=remove;
   }
   node.remove();
  }
  shown.forEach((item,i)=>{
   let card=this.#cards.get(item.id);if(!card){card=this.#card(item);this.#cards.set(item.id,card);}
   const node=card.element;if(this.#items.children[i]!==node)this.#items.insertBefore(node,this.#items.children[i]??null);
   if(previous){
    const a=previous.get(node);this.#anims.get(node)?.cancel();this.#anims.delete(node);const b=node.getBoundingClientRect();
    const dx=a?a.left-b.left:0,dy=a?a.top-b.top:4;
    if((!a||Math.abs(dx)+Math.abs(dy)>.5)&&typeof node.animate==='function'){
     const animation=node.animate([{transform:`translate(${dx}px,${dy}px)`,opacity:a?1:.6},{transform:'translate(0,0)',opacity:1}],{duration:210,delay:Math.min(57,i*19),fill:'backwards',easing:'ease-out'});
     this.#anims.set(node,animation);animation.onfinish=()=>{if(this.#anims.get(node)===animation)this.#anims.delete(node);};
    }
   }
  });
  this.#empty.hidden=shown.length>0;
  this.#status.textContent=`${shown.length} of ${this.#records.length} lanterns · ${this.#category||'All categories'}.`;
 }
 #open(id,trigger){
  if(this.#dialog.open||!this.#visible().some(record=>record.id===id)||typeof this.#dialog.showModal!=='function')return;
  this.#opener=trigger;this.#openId=id;this.#detail();this.#dialog.showModal();this.#buttons[2].focus({preventScroll:true});
  if(this.#motion()&&typeof this.#dialog.animate==='function')this.#dialogAnimation=this.#dialog.animate([{transform:'translateY(8px) scale(.965)',opacity:.56},{transform:'translateY(0) scale(1)',opacity:1}],{duration:210,easing:'ease-out'});
  this.#emit('open');
 }
 #detail(){
  const visible=this.#visible(),index=visible.findIndex(item=>item.id===this.#openId),item=visible[index];if(!item)return;
  this.#detailPlate.dataset.hue=item.hue;
  this.#detailId.textContent=item.id.toUpperCase();this.#judul.textContent=item.title;this.#caption.textContent=item.description;
  this.#position.textContent=`${index+1} of ${visible.length} · ${this.#category||'All categories'}`;
  this.#buttons[0].setAttribute('aria-disabled',String(index===0));this.#buttons[1].setAttribute('aria-disabled',String(index===visible.length-1));
  this.#detailImg.hidden=true;this.#detailFallback.hidden=false;this.#detailImg.alt=item.alt;
  if(item.image){this.#detailImg.src=item.image;if(this.#detailImg.complete&&this.#detailImg.naturalWidth){this.#detailImg.hidden=false;this.#detailFallback.hidden=true;}}
  else this.#detailImg.removeAttribute('src');
 }
 #step(delta){
  if(!this.#openId)return;
  const items=this.#visible(),index=items.findIndex(item=>item.id===this.#openId),next=items[index+delta];
  if(!next)return;
  this.#openId=next.id;this.#detail();
  this.#dialogAnimation?.cancel();
  if(this.#motion()&&typeof this.#detailPlate.animate==='function')this.#dialogAnimation=this.#detailPlate.animate([{transform:`translateX(${delta*5}px)`,opacity:.62},{transform:'translateX(0)',opacity:1}],{duration:160,easing:'ease-out'});
  this.#emit(delta>0?'next':'previous');
 }
 #close(emit,focus){
  if(!this.#dialog.open)return;
  const current=this.#cards.get(this.#openId)?.button;this.#dialogAnimation?.cancel();this.#dialog.close();this.#openId=null;
  this.#detailImg.removeAttribute('src');
  if(focus&&this.isConnected)(current?.isConnected?current:this.#opener?.isConnected?this.#opener:this.#categories.querySelector('input:checked'))?.focus({preventScroll:true});
  this.#opener=null;
  if(emit)this.#emit('close');
 }
 #emit(action){this.dispatchEvent(new CustomEvent('lanterncontactsheetchange',{detail:Object.freeze({...this.value,action}),bubbles:true,composed:true}));}
}
if(globalThis.customElements&&!customElements.get('ll-lantern-contact-sheet'))customElements.define('ll-lantern-contact-sheet',LanternContactSheet);
