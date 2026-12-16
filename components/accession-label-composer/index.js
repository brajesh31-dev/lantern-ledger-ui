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
:host{color:#252b24;display:block;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
section{border-block:1px solid #948c76}
.desk{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.34fr);align-items:stretch}
.form,.label-region{min-width:0;padding:clamp(.85rem,2.5vw,1.65rem)}
.form{background:#eee9dc}
.eyebrow{margin:0 0 1.08rem;padding-bottom:.48rem;border-bottom:1px solid #aaa28d;color:#526451;text-transform:uppercase;font:700 .69rem/1.4 ui-monospace,monospace;letter-spacing:.09em}
.eyebrow span{margin-right:.6em;color:#814631}
label{display:grid;gap:.24rem;font-weight:650;font-size:.83rem;margin:0 0 .54rem;min-width:0}
input,textarea,button{color:#262c25;background:#fdf9ed;border:1px solid #88816e;border-radius:0;padding:.47rem .58rem;min-height:44px;font:inherit;min-width:0}
textarea{resize:vertical;min-height:68px}
input[aria-invalid=true]{border:2px solid #9b4432}
:focus-visible{outline:2px solid #3b5949;outline-offset:2px}
.actions{display:flex;flex-wrap:wrap;gap:.48rem;margin-top:.9rem}
button{font-weight:625;font-size:.79rem;color:#344736}
button:first-child{background:#405645;color:#fff;border-color:#405645}
button[aria-disabled=true]{opacity:.62}button:not([aria-disabled=true]){cursor:pointer}
.label-region{background:#e2e6d9;border-inline-start:1px solid #948c76}
.board{position:relative;isolation:isolate;display:grid;place-items:center;padding:clamp(1.2rem,4vw,2.55rem) clamp(.5rem,2.4vw,1.35rem) 1.95rem;border:1px solid #8a9a84;background-color:#cfd8c7;background-image:linear-gradient(to right,#4b694b12 1px,transparent 1px),linear-gradient(to bottom,#4b694b12 1px,transparent 1px);background-size:12px 12px;overflow:hidden}
.board::before{content:'';position:absolute;inset:.3rem;pointer-events:none;border:1px solid #70806c66}
.witness{position:absolute;z-index:1;right:.65rem;bottom:.83rem;display:grid;align-content:center;min-height:1.15rem;padding:.1rem .25rem;border:1px solid #824c35;color:#713c29;background:#efe3cd;font:700 .57rem/1 ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;visibility:hidden;pointer-events:none}.board[data-export] .witness{visibility:visible}
.guide{position:absolute;bottom:calc(1.95rem - 7px - .38rem);left:8%;right:8%;height:.38rem;border-bottom:1px solid #647761;background:repeating-linear-gradient(90deg,#647761 0 1px,transparent 1px 12px)}
.card{position:relative;isolation:isolate;display:grid;align-content:start;gap:.32rem;width:min(100%,90mm);aspect-ratio:90/55;min-height:8.2rem;padding:clamp(.62rem,2.6vw,1rem);background:#fbf4df;border:1px solid #b2a37d;box-shadow:3px 5px 0 #5266504a;overflow-wrap:anywhere}
.card::after{content:'';position:absolute;inset:.28rem;border:1px solid #b2a37d80;pointer-events:none}
.card-head{display:flex;align-items:center;justify-content:space-between;gap:.5rem;border-bottom:1px solid #99865f;padding-bottom:.23rem}
.card .mark{inline-size:3.05rem;block-size:2.2rem;color:#5c6b53;display:block;flex:none}
.imprint{text-transform:uppercase;color:#6b5a40;font:700 .61rem/1.2 ui-monospace,monospace;letter-spacing:.09em}
.card .id{margin:0;font:700 .72rem ui-monospace,monospace;letter-spacing:.075em;color:#5c513b}
.card h3{margin:0;font:500 clamp(1.15rem,3.2vw,1.68rem)/1.06 Georgia,serif;color:#252c24}
.card p.provenance{font-size:.81rem;color:#45473b;margin:0}
.print-hint,.status{font-size:.78rem;color:#425242;margin:.55rem 0 0;overflow-wrap:anywhere}
.status{display:block;margin:0;padding:.48rem clamp(.85rem,2.5vw,1.65rem);border-top:1px solid #948c76;background:#f1ede2}
.status[data-export]{color:#77462e;border-inline-start:3px solid #8f5034}
.manual-label{display:block;margin:.58rem 0 0;padding:0 clamp(.85rem,2.5vw,1.65rem) .55rem;color:#77462e}
.manual{width:100%;min-height:6rem;font: .85rem monospace;background:#fffae8}
[hidden]{display:none!important}
@media(max-width:670px){.desk{grid-template-columns:minmax(0,1fr)}.label-region{border-inline-start:0;border-top:1px solid #948c76}.eyebrow{margin-bottom:.7rem}}
@media print{
 section,.desk,.label-region,.board{display:block;margin:0;padding:0;background:white;border:0}
 .form,.eyebrow,.print-hint,.status,.manual-label,.board::before,.guide,.witness{display:none!important}
 .card{background-color:#fbf4df;width:90mm;height:55mm;min-height:0;aspect-ratio:auto;box-shadow:none;padding:4mm;gap:1mm;break-inside:avoid;print-color-adjust:exact;-webkit-print-color-adjust:exact}
 .card .mark{width:10mm;height:7mm}.imprint{font-size:6pt}
 .card .id{font-size:7pt}.card h3{font-size:13pt}.card .provenance{font-size:8pt}
}
`;
const Base=globalThis.HTMLElement??class {};
export class AccessionLabelComposer extends Base {
 #draft={...defaults};#fields;#status;#buttons;#board;#witness;#witnessAnimation;#labelCard;#title;#id;#provenance;#manual;#manualWrapper;#animation;#copyPending=false;#generation=0;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  root.innerHTML=`<style>${css}</style><section aria-label="Accession Label Composer"><div class="desk"><form class="form"><p class="eyebrow"><span>01</span> Set the type</p><label>Object title<input name="title" type="text" required maxlength="100" autocomplete="off"></label><label>Accession ID<input name="accessionId" type="text" required maxlength="32" autocomplete="off" spellcheck="false"></label><label>Provenance note<textarea name="provenance" maxlength="220" rows="3"></textarea></label><div class="actions"><button type="button">Copy label text</button><button type="button">Download label text</button></div></form><div class="label-region" role="region" aria-label="Accession label preview"><p class="eyebrow"><span>02</span> Read the proof</p><div class="board"><span class="guide" aria-hidden="true"></span><span class="witness" aria-hidden="true"></span><div class="card"><div class="card-head"><span class="imprint">Lantern Ledger<br>Collection label</span><svg class="mark" viewBox="0 0 64 46" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path fill="#d8dfbf" d="M27 10c0 5-2 8-10 13-6 4-6 11 1 14 7 3 21 3 28 0 7-3 7-10 1-14-8-5-10-8-10-13Z"/><path d="M27 10h10m-10-2h10m-9 31h8m-8 2h8m-9-31C17 26 12 33 24 39m6-29c-9 17-11 25-2 29m4-29v29m2-29c9 17 11 25 2 29m1-29c10 16 15 23 3 29M31 7c0-5 3-5 3-1m-18 20c8 3 23 3 32 0m-34 7c11 4 25 4 36 0" stroke-width=".85"/><path d="M3 9h10m-5-5v10m43 23h10m-5-5v10" stroke="#907052" stroke-width=".65"/></g></svg></div><p class="id"></p><h3></h3><p class="provenance"></p></div></div><p class="print-hint">Print label: 90 × 55 mm. Use 100% or Actual size in the browser print dialog.</p></div></div><label class="manual-label" hidden>Text to copy manually<textarea class="manual" readonly></textarea></label><output class="status" aria-label="Accession label status" aria-live="polite"></output></section>`;
  const q=s=>root.querySelector(s);this.#fields=[...root.querySelectorAll('form input, form textarea')];this.#status=q('output');this.#buttons=[...root.querySelectorAll('button')];
  this.#board=q('.board');this.#witness=q('.witness');this.#labelCard=q('.card');this.#title=q('.card h3');this.#id=q('.card .id');this.#provenance=q('.card .provenance');this.#manual=q('.manual');this.#manualWrapper=q('.manual-label');
  for(const field of this.#fields)field.addEventListener('input',()=>{this.#draft[field.name]=field.value;this.#generation++;this.#draw();});
  q('form').addEventListener('submit',event=>event.preventDefault());
  this.#buttons[0].addEventListener('click',()=>void this.#copy());
  this.#buttons[1].addEventListener('click',()=>this.#download());
  this.#fill();this.#draw();
 }
 connectedCallback(){if(Object.hasOwn(this,'label')){const value=this.label;delete this.label;this.label=value;}}
 disconnectedCallback(){this.#animation?.cancel();this.#witnessAnimation?.cancel();this.#generation++;}
 get label(){return this.value;}
 set label(value){this.#draft={title:typeof value?.title==='string'?value.title:'',accessionId:typeof value?.accessionId==='string'?value.accessionId:'',provenance:typeof value?.provenance==='string'?value.provenance:''};this.#generation++;this.#fill();this.#draw();}
 get value(){const label=normalizeAccessionLabel(this.#draft);return label?Object.freeze(label):null;}
 get exportText(){return formatAccessionLabel(this.#draft);}
 #fill(){for(const field of this.#fields)field.value=this.#draft[field.name];}
 #draw(){
  const normalized=this.value,raw=this.#draft;
  delete this.#status.dataset.export;delete this.#board.dataset.export;
  this.#animation?.cancel();this.#witnessAnimation?.cancel();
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
  this.#status.dataset.export=method;this.#board.dataset.export=method;
  this.#witness.textContent=method==='copy'?'Copied':'File requested';
  this.#animation?.cancel();this.#witnessAnimation?.cancel();
  if(typeof this.#labelCard.animate==='function'&&!this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches){
   // A proof seats against the registration line once. Export is already complete.
   this.#animation=this.#labelCard.animate([
    {transform:'translateY(0)',easing:'ease-out'},
    {transform:'translateY(-4px)',offset:.25,easing:'ease-in'},
    {transform:'translateY(7px)',boxShadow:'1px 1px 0 #52665066',offset:.58,easing:'ease-out'},
    {transform:'translateY(0)',boxShadow:'3px 5px 0 #5266504a'}
   ],{duration:330});
   this.#witnessAnimation=this.#witness.animate([
    {opacity:0},
    {opacity:0,offset:.56},
    {opacity:1,offset:.62},
    {opacity:1}
   ],{duration:330});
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
