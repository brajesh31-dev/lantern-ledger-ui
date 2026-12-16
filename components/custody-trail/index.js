const EXAMPLES = [
  {id:'maker',dateLabel:'09 Feb 1937',evidence:'confirmed',title:'Workshop register',description:'The workshop ledger records the lantern as stock at its first inventory.',source:'Example source: Register 12 / leaf 4'},
  {id:'transfer',dateLabel:'Circa 1948',evidence:'approximate',title:'Custody suggested by a label',description:'A detached label suggests a transfer around 1948. Neither the recipient nor the date has been confirmed.',source:'Example source: Loose label / undated'},
  {id:'catalogue',dateLabel:'12 Jun 1982',evidence:'confirmed',title:'Collection accession',description:'The intake record places the object under an accession number on this date.',source:'Example source: Intake book / folio 12'}
];
const EVIDENCE = Object.freeze({confirmed:'Confirmed',approximate:'Approximate',unverified:'Unverified'});
const clean = (s,n) => typeof s==='string'?s.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n):'';
export function normalizeCustodyRecords(input){
  const output=[],seen=new Set();
  if(Array.isArray(input)) for(const r of input.slice(0,400)){
    const id=typeof r?.id==='string'&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,47}$/.test(r.id)?r.id:'';
    const title=clean(r?.title,100);
    if(!id||!title||seen.has(id))continue;
    seen.add(id);
    const evidence=Object.hasOwn(EVIDENCE,r.evidence)?r.evidence:'unverified';
    output.push(Object.freeze({id,title,evidence,dateLabel:clean(r.dateLabel,48)||'Undated',description:clean(r.description,1200),source:clean(r.source,160)}));
  }
  return Object.freeze(output);
}
export function chooseCustodyRecord(records,selectedId,confirmedOnly=false){
  const visible=records.filter(r=>!confirmedOnly||r.evidence==='confirmed');
  return visible.find(r=>r.id===selectedId)??visible[0]??null;
}
const style=":host{display:block;color:var(--ll-custody-ink,#263232);font:1rem/1.5 system-ui,sans-serif} [part=empty]{padding:0.5rem 0} .visually-hidden{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n*{box-sizing:border-box}body{margin:0;background:#f1ede4;color:#263232;font:16px/1.5 system-ui,sans-serif}\nmain{max-width:1100px;margin:auto;padding:clamp(20px,6vw,70px)}\nsmall,.eyebrow,button time{font:600 11px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em}\nh1{font:500 clamp(3rem,9vw,6.2rem)/.94 Georgia,serif;letter-spacing:-.065em;margin:.08em 0 .16em}p{max-width:51ch}\n.desk{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(18px,4vw,52px);margin-top:2.2rem;padding-top:1.1rem;border-top:1px solid #afa598;align-items:start}\nfieldset{border:0;margin:0 0 .7rem;padding:0;display:flex;gap:.45rem 1rem;flex-wrap:wrap}legend{margin-bottom:.5rem}label{font-size:.9rem;min-height:34px;display:flex;align-items:center;gap:.3rem}input{accent-color:#953326}\nol{padding-left:24px;margin:0;position:relative;list-style:none;border-left:1px solid #8a8c85}\nli{position:relative}li::before{position:absolute;left:-29px;top:1.45rem;width:9px;height:9px;border:1px solid #626c67;background:#f1ede4;border-radius:50%;content:''}\nli:has([aria-current=true])::before{background:#953326;border-color:#953326}\nli+li{border-top:1px solid #c2b9ac}\nbutton{font:inherit;text-align:left;border:0;padding:.65rem .65rem;width:100%;background:none;color:inherit;min-height:48px}\nbutton strong,button time{display:block}button time{color:#6c4c3f;margin-bottom:.2rem}\nbutton[aria-current=true]{color:#78291f;background:#efe0d3}\nbutton:focus-visible,input:focus-visible{outline:3px solid #8e2e22;outline-offset:2px}\n.dossier{position:relative;isolation:isolate;margin:0;padding:1.1rem clamp(18px,5vw,40px) 1.5rem;background:#dce5e1;border:1px solid #879892;min-height:260px;overflow:hidden}\n.dossier svg{position:absolute;inset:auto -30px -40px auto;width:215px;z-index:-1;color:#536e64;opacity:.2}\n.dossier h2{font:500 clamp(1.8rem,5vw,3.4rem)/1 Georgia,serif;letter-spacing:-.045em;margin:.55rem 0}\n.dossier .stamp{display:inline-block;padding:.32rem .55rem;border:1px solid #89574b;color:#6e3026;background:#eee2d3}\n[hidden]{display:none!important}\n@media(max-width:680px){.desk{grid-template-columns:1fr}.dossier svg{width:170px}}\n";
const view="<section class=\"desk\" aria-label=\"Custody trail study\">\n<div><fieldset><legend><small>Show records</small></legend><label><input type=\"radio\" name=\"evidence\" value=\"all\" checked> All evidence</label><label><input type=\"radio\" name=\"evidence\" value=\"confirmed\"> Confirmed only</label></fieldset>\n<ol aria-label=\"Custody records\"></ol><p part=\"empty\" hidden>No records match this filter.</p></div>\n<article class=\"dossier\" aria-label=\"Selected record\"><svg viewBox=\"0 0 200 180\" fill=\"none\" aria-hidden=\"true\"><path d=\"M20 42h160v105H20zM30 54h140v82H30zM38 69h56m-56 12h84m-84 12h74m-74 12h54\" stroke=\"currentColor\"/><circle cx=\"145\" cy=\"105\" r=\"20\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"145\" cy=\"105\" r=\"14\" stroke=\"currentColor\" stroke-dasharray=\"2 3\"/></svg><span class=\"stamp\"><small></small></span><h2></h2><p class=\"description\"></p><p><small class=\"source\"></small></p></article>\n<p class=\"visually-hidden\" role=\"status\"></p></section>";
export class CustodyTrail extends (globalThis.HTMLElement??class{}){
  #records=normalizeCustodyRecords(EXAMPLES);
  #selectedId='maker';
  #confirmedOnly=false;
  #animation;
  get records(){return this.#records}
  set records(input){this.#records=normalizeCustodyRecords(input);this.#rebuild();this.#sync(false);}
  get value(){return Object.freeze({confirmedOnly:this.#confirmedOnly,record:chooseCustodyRecord(this.#records,this.#selectedId,this.#confirmedOnly)})}
  connectedCallback(){
    if(this.shadowRoot)return;
    const root=this.attachShadow({mode:'open'});
    root.innerHTML='<style>'+style+'</style>'+view;
    root.querySelector('fieldset').addEventListener('change',event=>{
      const next=event.target.value==='confirmed';
      if(next===this.#confirmedOnly)return;
      this.#confirmedOnly=next;
      this.#sync(false);
      this.#emit('filter');
    });
    root.querySelector('ol').addEventListener('click',event=>{
      const target=event.target.closest('button[data-id]');
      if(!target||this.#selectedId===target.dataset.id)return;
      this.#selectedId=target.dataset.id;
      this.#sync(true);
      this.#emit('select');
    });
    this.#rebuild();
    this.#sync(false);
  }
  #rebuild(){
    const list=this.shadowRoot?.querySelector('ol');
    if(!list)return;
    list.replaceChildren(...this.#records.map(r=>{
      const doc=this.ownerDocument,li=doc.createElement('li'),button=doc.createElement('button'),date=doc.createElement('time'),title=doc.createElement('strong');
      button.dataset.id=r.id;
      button.type='button';
      date.textContent=r.dateLabel;
      title.textContent=r.title;
      button.append(date,title);
      li.append(button);
      return li;
    }));
  }
  #sync(animate){
    const root=this.shadowRoot;
    if(!root)return;
    const record=chooseCustodyRecord(this.#records,this.#selectedId,this.#confirmedOnly);
    this.#selectedId=record?.id??null;
    const rows=root.querySelectorAll('ol button');
    rows.forEach((button,i)=>{
      const selected=button.dataset.id===this.#selectedId;
      if(selected)button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
      button.parentElement.hidden=this.#confirmedOnly&&this.#records[i].evidence!=='confirmed';
    });
    const card=root.querySelector('.dossier');
    card.hidden=!record;
    root.querySelector('[part=empty]').hidden=!!record;
    this.#animation?.cancel();
    if(!record)return;
    const stamp=card.querySelector('.stamp');
    stamp.firstElementChild.textContent=EVIDENCE[record.evidence];
    card.querySelector('h2').textContent=record.title;
    card.querySelector('.description').textContent=record.description;
    card.querySelector('.source').textContent=record.source;
    if(animate&&this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: no-preference)').matches)
      this.#animation=stamp.animate([{transform:'translateY(-3px)',opacity:.65},{transform:'translateY(0)',opacity:1}],{duration:170,easing:'ease-out'});
  }
  #emit(action){
    const value=this.value;
    this.shadowRoot.querySelector('[role=status]').textContent=value.record?'Showing '+value.record.title+'. '+EVIDENCE[value.record.evidence]+'.':'No records match this filter.';
    this.dispatchEvent(new CustomEvent('custodytrailchange',{bubbles:true,composed:true,detail:Object.freeze({action,value})}));
  }
}
if(globalThis.customElements&&!customElements.get('ll-custody-trail'))customElements.define('ll-custody-trail',CustodyTrail);
