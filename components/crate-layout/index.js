const DEFAULT_PLAN=Object.freeze({caseWidth:370,caseHeight:222,objectWidth:290,objectHeight:168});
function planSnapshot(plan){
 const output={};
 for(const key of ['caseWidth','caseHeight','objectWidth','objectHeight']){
  const n=plan?.[key];
  if(!Number.isInteger(n)||n<1||n>20000)throw new RangeError('Invalid dimension: '+key);
  output[key]=n;
 }
 return Object.freeze(output);
}
export function crateClearance(input,rotation=0){
 if(rotation!==0&&rotation!==90)throw new RangeError('Orientation must be 0° or 90°.');
 const plan=planSnapshot(input),w=rotation===0?plan.objectWidth:plan.objectHeight,h=rotation===0?plan.objectHeight:plan.objectWidth;
 const horizontalClearance=plan.caseWidth-w,verticalClearance=plan.caseHeight-h;
 return Object.freeze({plan,rotation,horizontalClearance,verticalClearance,fits:horizontalClearance>=0&&verticalClearance>=0});
}
const style=":host{display:block;color:#29312e;font:1rem/1.5 system-ui,sans-serif}button:disabled{background:#e3d8c9;color:#625344;border-color:#aa9983;cursor:not-allowed}\n*{box-sizing:border-box}body{margin:0;background:#f1ede4;color:#29312e;font:16px/1.5 system-ui,sans-serif}\nmain{max-width:1050px;margin:auto;padding:clamp(20px,6vw,70px)}h1{font:500 clamp(3rem,9vw,6.1rem)/.9 Georgia,serif;letter-spacing:-.06em;margin:.1em 0 .18em}small{font:600 11px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.15em;color:#684936}\np{max-width:51ch}.bench{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:center;gap:clamp(20px,5vw,55px);margin-top:2rem;border-top:1px solid #b5a998;padding-top:1.1rem}\nfigure{margin:0;background:#eadfcb;border:1px solid #aa937b}svg{display:block;width:100%;height:auto;overflow:hidden}figcaption{padding:.6rem 1rem;border-top:1px solid #aa937b}\n.part{transform-box:view-box;transform-origin:260px 177px}.part[data-turn=true]{transform:rotate(90deg)}.part{transition:transform 250ms cubic-bezier(.2,.65,.3,1)}\ndl{display:grid;grid-template-columns:1fr auto;gap:.55rem 1rem}dt,dd{border-bottom:1px solid #b5a998;padding:.35rem 0}dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}\nbutton{font:inherit;padding:.58rem .9rem;min-height:44px;border:1px solid #343d32;background:#343d32;color:#fffdf4;margin-right:.2rem}button.secondary{background:transparent;color:inherit}button:focus-visible{outline:3px solid #93392d;outline-offset:3px}\n[role=status]{min-height:3ch;margin-top:1rem;font-weight:600}.over{color:#832d25}\n@media(max-width:680px){.bench{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.part{transition:none}}\n";
const view="<section class=\"bench\" aria-label=\"Crate layout\">\n<figure><svg viewBox=\"0 0 520 355\" role=\"img\" aria-label=\"Crate and object footprints at the same scale\">\n<defs><pattern id=\"kraft\" width=\"12\" height=\"12\" patternUnits=\"userSpaceOnUse\"><path d=\"M0 12 12 0\" stroke=\"#937654\" stroke-opacity=\".12\"/></pattern></defs>\n<rect data-board x=\"64\" y=\"51\" width=\"392\" height=\"252\" fill=\"#d3b990\" stroke=\"#765b41\"/><rect data-case x=\"75\" y=\"66\" width=\"370\" height=\"222\" fill=\"#f5e7cf\" stroke=\"#80684f\"/><rect data-case x=\"75\" y=\"66\" width=\"370\" height=\"222\" fill=\"url(#kraft)\"/>\n<path d=\"M50 177h420m-210-139v278\" stroke=\"#867660\" stroke-dasharray=\"4 5\"/>\n<g class=\"part\" data-turn=\"false\"><rect data-object x=\"115\" y=\"93\" width=\"290\" height=\"168\" rx=\"22\" fill=\"#91a69e\" fill-opacity=\".7\" stroke=\"#364d44\" stroke-width=\"2\"/><path data-seams d=\"M135 120h250m-250 114h250\" stroke=\"#486d62\" stroke-opacity=\".65\"/><path data-spine d=\"M260 115v124\" stroke=\"#38534a\" stroke-opacity=\".75\"/><circle cx=\"260\" cy=\"177\" r=\"5\" fill=\"#403e31\"/></g>\n<path data-rule d=\"M75 308v9m370-9v9m-370-4h370\" stroke=\"#765b41\"/>\n<text x=\"260\" y=\"336\" text-anchor=\"middle\" fill=\"#584a3b\" font-family=\"monospace\" font-size=\"11\">INTERIOR PLAN \u00b7 FICTITIOUS SPECIMEN</text>\n</svg><figcaption><small>Fig. 09 / top view / equal axes</small></figcaption></figure>\n<div><small>Case 3 / interior dimensions</small><dl><dt>Orientation</dt><dd data-angle>0\u00b0</dd><dt>Horizontal clearance</dt><dd data-wide>80 mm</dd><dt>Vertical clearance</dt><dd data-tall>54 mm</dd></dl><button type=\"button\" class=\"secondary\" data-rotate>Rotate 90\u00b0</button><button type=\"button\" data-save>Record fit</button><p role=\"status\">No orientation recorded.</p></div>\n</section>";
const label=n=>n<0?(-n)+' mm over':n+' mm';
export class CrateLayout extends (globalThis.HTMLElement??class{}){
 #plan=DEFAULT_PLAN;#rotation=0;#record=null;
 get plan(){return this.#plan}
 set plan(input){this.#plan=planSnapshot(input);this.#rotation=0;this.#record=null;this.#draw();}
 get preview(){return crateClearance(this.#plan,this.#rotation)}
 get value(){return this.#record}
 connectedCallback(){
  if(this.shadowRoot)return;
  const root=this.attachShadow({mode:'open'});
  root.innerHTML='<style>'+style+'</style>'+view;
  root.querySelector('[data-rotate]').addEventListener('click',()=>{this.#rotation=this.#rotation===0?90:0;this.#draw();});
  root.querySelector('[data-save]').addEventListener('click',()=>{
   const fit=this.preview;
   if(!fit.fits||this.#record?.rotation===fit.rotation)return;
   this.#record=fit;
   this.#draw();
   this.dispatchEvent(new CustomEvent('cratelayoutchange',{bubbles:true,composed:true,detail:fit}));
  });
  this.#draw();
 }
 #draw(){
  const root=this.shadowRoot;
  if(!root)return;
  const fit=this.preview,p=this.#plan;
  const k=Math.min(370/Math.max(p.caseWidth,p.objectWidth,p.objectHeight),260/Math.max(p.caseHeight,p.objectWidth,p.objectHeight));
  const rect=(target,w,h)=>{target.setAttribute('x',260-w/2);target.setAttribute('y',177-h/2);target.setAttribute('width',w);target.setAttribute('height',h);};
  const caseW=p.caseWidth*k,caseH=p.caseHeight*k,objW=p.objectWidth*k,objH=p.objectHeight*k;
  rect(root.querySelector('[data-board]'),caseW+22,caseH+22);
  root.querySelectorAll('[data-case]').forEach(item=>rect(item,caseW,caseH));
  const obj=root.querySelector('[data-object]');
  rect(obj,objW,objH);obj.setAttribute('rx',Math.min(22,objW/4,objH/4));
  root.querySelector('[data-seams]').setAttribute('d','M'+(260-objW*.39)+' '+(177-objH*.33)+'h'+objW*.78+'m'+(-objW*.78)+' '+objH*.66+'h'+objW*.78);
  root.querySelector('[data-spine]').setAttribute('d','M260 '+(177-objH*.37)+'v'+objH*.74);
  const left=260-caseW/2;
  root.querySelector('[data-rule]').setAttribute('d','M'+left+' 308v9m'+caseW+'-9v9m'+(-caseW)+'-4h'+caseW);
  root.querySelector('.part').dataset.turn=String(fit.rotation===90);
  root.querySelector('[data-angle]').textContent=fit.rotation+'°';
  for(const [attr,value] of [['wide',fit.horizontalClearance],['tall',fit.verticalClearance]]){
   const el=root.querySelector('[data-'+attr+']');el.textContent=label(value);el.classList.toggle('over',value<0);
  }
  root.querySelector('[data-save]').disabled=!fit.fits;
  const status=root.querySelector('[role=status]');
  status.textContent=fit.fits?(this.#record?.rotation===fit.rotation?'Recorded: '+fit.rotation+'° orientation.':'This orientation fits within the interior.'):'This orientation overhangs the interior.';
 }
}
if(globalThis.customElements&&!customElements.get('ll-crate-layout'))customElements.define('ll-crate-layout',CrateLayout);
