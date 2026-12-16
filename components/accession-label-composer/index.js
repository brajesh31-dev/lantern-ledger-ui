const defaults={title:'Celadon pear lantern',accessionId:'LL-002',provenance:'Study collection; workshop origin not recorded.'};
const clean=(value,limit)=>typeof value==='string'?value.replace(/[\p{Cc}\p{Cf}\u2028\u2029]/gu,' ').replace(/\s+/gu,' ').trim().slice(0,limit):'';
export function normalizeAccessionLabel(value){
 const id=typeof value?.accessionId==='string'?value.accessionId.trim():'',title=clean(value?.title,100),provenance=clean(value?.provenance,220);
 if(!/^[a-z0-9][a-z0-9_.-]{0,31}$/i.test(id)||!title)return null;
 return {title,accessionId:id,provenance};
}
export function formatAccessionLabel(value){
 const label=normalizeAccessionLabel(value);
 return label?`${label.title}\nAccession ID: ${label.accessionId}\n${label.provenance?`Provenance: ${label.provenance}\n`:''}`:'';
}
export function accessionLabelFilename(value){
 const label=normalizeAccessionLabel(value);
 return label?`accession-label-${label.accessionId.toLowerCase().replace(/\./g,'-')}.txt`:'';
}
const css=`
:host{color:#38455e;display:block;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{padding:clamp(.68rem,2.6vw,1.35rem);border:1px solid #aeaa96;background:#eeeadb}
.desk{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:.72rem;align-items:start}
.form,.label-region{min-width:0}
label{display:grid;gap:.28rem;font-weight:650;font-size:.86rem;margin:0 0 .52rem;min-width:0}
input,textarea,button{color:#3c4b61;background:#fbf3dc;border:1px solid #989a91;border-radius:3px;padding:.4rem .52rem;min-height:44px;font:inherit;min-width:0}
textarea{resize:vertical;min-height:76px}
input[aria-invalid=true]{border:2px solid #9b534b}
:focus-visible{outline:2px solid #4d5987;outline-offset:2px}
.actions{display:flex;flex-wrap:wrap;gap:.42rem}
button[aria-disabled=true]{opacity:.55}button:not([aria-disabled=true]){cursor:pointer}
.board{position:relative;background:#e1e4d9;border:1px solid #a5ac98;padding:clamp(.65rem,2vw,1.12rem);overflow:hidden;min-height:7rem}
.board::before{content:'';position:absolute;inset:.32rem;border:1px solid #b5bda9;pointer-events:none}
.card{position:relative;isolation:isolate;display:grid;align-content:start;gap:.32rem;width:min(100%,90mm);aspect-ratio:90/55;min-height:8.2rem;padding:clamp(.62rem,2.6vw,1rem);background-color:#faf0d5;background-image:radial-gradient(#c7b59860 .7px,transparent .8px);background-size:9px 11px;border:1px solid #afa185;box-shadow:2px 3px 0 #c4bea6;overflow-wrap:anywhere}
.card::after{content:'';position:absolute;inset:.27rem;border:1px solid #d9c9ab;pointer-events:none}
.card .mark{width:100%;max-height:1.05rem;color:#5d6a90;display:block}
.card .id{margin:0;font:700 .72rem monospace;letter-spacing:.075em;color:#566389}
.card h3{margin:0;font:500 clamp(1.15rem,3.2vw,1.65rem)/1.11 Georgia,serif;color:#364566}
.card p.provenance{font-size:.86rem;color:#515369;margin:0}
.print-hint,.status{font-size:.84rem;color:#5c6458;margin:.55rem 0 0;overflow-wrap:anywhere}
.manual-label{display:block;margin:.58rem 0 0}
.manual{width:100%;min-height:6rem;font: .85rem monospace;background:#fffae8}
[hidden]{display:none!important}
@media(max-width:635px){.desk{grid-template-columns:minmax(0,1fr)}}
@media print{
 section,.desk,.label-region,.board{display:block;margin:0;padding:0;background:white;border:0}
 .form,.print-hint,.status,.manual-label,.board::before{display:none!important}
 .card{background-color:#faf0d5;width:90mm;height:55mm;min-height:0;aspect-ratio:auto;box-shadow:none;padding:4mm;gap:1mm;break-inside:avoid;print-color-adjust:exact;-webkit-print-color-adjust:exact}
 .card .id{font-size:7pt}.card h3{font-size:13pt}.card .provenance{font-size:8pt}
}
`;
const Base=globalThis.HTMLElement??class {};
export class AccessionLabelComposer extends Base {
 #draft={...defaults};#fields;#status;#buttons;#labelCard;#title;#id;#provenance;#manual;#manualWrapper;#animation;#copyPending=false;#generation=0;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${css}</style><section aria-label="Accession Label Composer"><div class="desk"><form class="form"><label>Object title<input name="title" type="text" required maxlength="100" autocomplete="off"></label><label>Accession ID<input name="accessionId" type="text" required maxlength="32" autocomplete="off" spellcheck="false"></label><label>Provenance note<textarea name="provenance" maxlength="220" rows="3"></textarea></label><div class="actions"><button type="button">Copy label text</button><button type="button">Download label text</button></div></form><div class="label-region" role="region" aria-label="Accession label preview"><div class="board"><div class="card"><svg class="mark" viewBox="0 0 210 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7h210M7 0v14m196-14v14m-196-7h16m164 0h16" stroke="currentColor" fill="none"/></svg><p class="id"></p><h3></h3><p class="provenance"></p></div></div><p class="print-hint">Print label: 90 × 55 mm. Use 100% or Actual size in the browser print dialog.</p></div></div><label class="manual-label" hidden>Text to copy manually<textarea class="manual" readonly></textarea></label><output class="status" aria-label="Accession label status" aria-live="polite"></output></section>`;
  const q=s=>root.querySelector(s);this.#fields=[...root.querySelectorAll('form input, form textarea')];this.#status=q('output');this.#buttons=[...root.querySelectorAll('button')];
  this.#labelCard=q('.card');this.#title=q('.card h3');this.#id=q('.card .id');this.#provenance=q('.card .provenance');this.#manual=q('.manual');this.#manualWrapper=q('.manual-label');
  for(const field of this.#fields)field.addEventListener('input',()=>{this.#draft[field.name]=field.value;this.#generation++;this.#draw();});
  q('form').addEventListener('submit',event=>event.preventDefault());
  this.#buttons[0].addEventListener('click',()=>void this.#copy());
  this.#buttons[1].addEventListener('click',()=>this.#download());
  this.#fill();this.#draw();
 }
 connectedCallback(){if(Object.hasOwn(this,'label')){const value=this.label;delete this.label;this.label=value;}}
 disconnectedCallback(){this.#animation?.cancel();this.#generation++;}
 get label(){return this.value;}
 set label(value){this.#draft={title:typeof value?.title==='string'?value.title:'',accessionId:typeof value?.accessionId==='string'?value.accessionId:'',provenance:typeof value?.provenance==='string'?value.provenance:''};this.#generation++;this.#fill();this.#draw();}
 get value(){const label=normalizeAccessionLabel(this.#draft);return label?Object.freeze(label):null;}
 get exportText(){return formatAccessionLabel(this.#draft);}
 #fill(){for(const field of this.#fields)field.value=this.#draft[field.name];}
 #draw(){
  const normalized=this.value,raw=this.#draft;
  const title=clean(raw.title,100),validId=/^[a-z0-9][a-z0-9_.-]{0,31}$/i.test(raw.accessionId.trim()),provenance=clean(raw.provenance,220);
  this.#fields[0].setAttribute('aria-invalid',String(!title));this.#fields[1].setAttribute('aria-invalid',String(!validId));
  this.#title.textContent=title||'Untitled specimen';this.#id.textContent=validId?raw.accessionId.trim():'Accession ID not set';
  this.#provenance.textContent=provenance;this.#provenance.hidden=!provenance;
  this.#manual.value=this.exportText;
  this.#buttons[0].setAttribute('aria-disabled',String(!normalized||this.#copyPending));
  this.#buttons[1].setAttribute('aria-disabled',String(!normalized));
  const message=normalized?'Label ready for local copy or download.':!title?'Enter an object title.':'Use an accession ID of 1–32 letters, digits, periods, hyphens or underscores, beginning with a letter or digit.';
  this.#say(message);
 }
 #say(message){if(this.#status.textContent!==message)this.#status.textContent=message;}
 #fallback(message){
  this.#manualWrapper.hidden=false;this.#manual.value=this.exportText;this.#manual.focus();this.#manual.select();this.#say(message);
 }
 #finish(label,body,method){
  this.#say(method==='copy'?`Copied label ${label.accessionId}.`:`Download requested for ${label.accessionId}.`);
  this.#animation?.cancel();
  if(typeof this.#labelCard.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches){
   this.#animation=this.#labelCard.animate([{transform:'translateY(-3px)'},{transform:'translateY(0)'}],{duration:160,easing:'ease-out'});
  }
  this.dispatchEvent(new CustomEvent('accessionlabelexport',{detail:Object.freeze({label,text:body,method}),bubbles:true,composed:true}));
 }
 async #copy(){
  const label=this.value,body=this.exportText,view=this.ownerDocument.defaultView;
  if(!label||this.#copyPending)return;
  const pointer=this.#generation;
  if(!view?.navigator?.clipboard?.writeText){this.#fallback('Clipboard unavailable. Copy the selected text manually or use Download label text.');return;}
  this.#copyPending=true;this.#draw();
  let success=false;
  try{await view.navigator.clipboard.writeText(body);success=true;}catch{}
  this.#copyPending=false;
  if(!this.isConnected)return;
  this.#draw();
  if(success){this.#finish(label,body,'copy');}
  else if(this.#generation===pointer)this.#fallback('Clipboard unavailable. Copy the selected text manually or use Download label text.');
 }
 #download(){
  const label=this.value,body=this.exportText,view=this.ownerDocument.defaultView;
  if(!label)return;
  if(!view?.URL?.createObjectURL){this.#fallback('Download unavailable. Copy the selected label text manually.');return;}
  const url=view.URL.createObjectURL(new view.Blob([body],{type:'text/plain;charset=utf-8'})),link=this.ownerDocument.createElement('a');
  link.href=url;link.download=accessionLabelFilename(label);link.hidden=true;this.shadowRoot.append(link);
  try{link.click();}finally{link.remove();view.setTimeout(()=>view.URL.revokeObjectURL(url),1500);}
  this.#finish(label,body,'download');
 }
}
if(globalThis.customElements&&!customElements.get('ll-accession-label-composer'))customElements.define('ll-accession-label-composer',AccessionLabelComposer);
