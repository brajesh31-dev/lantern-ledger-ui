const art = Object.freeze({
  drum:'M20 12H44M18 59h28M17 12c-15 9-15 39 0 47h30c16-8 16-38 0-47ZM29 12c-6 9-6 39 0 47m6-47c6 9 6 39 0 47M32 3v9m0 47v8',
  lotus:'M5 46q2-12 23-11Q12 24 17 9l17 18 10-24 5 26 11-5q-3 15-17 25l-5 9H18zM18 59h23m-20 5h15',
  lattice:'M21 9h22l12 14v39H9V23zM9 26h46M9 43h46M21 24v38m22-38v38M32 4v5m0 53v6',
});
const clean = (x,n) => typeof x === 'string' ? Array.from(x.trim()).slice(0,n).join('') : '';
export function normalizeExhibitionItems(items) {
  const list = [], seen = new Set();
  for (const raw of Array.isArray(items) ? items.slice(0,80) : []) {
    const id = clean(raw?.id,64), title = clean(raw?.title,120), note = clean(raw?.note,280);
    if (!id || !title || seen.has(id)) continue;
    seen.add(id);
    list.push(Object.freeze({id,title,...(note ? {note} : {}),...(typeof raw.motif === 'string' && Object.hasOwn(art,raw.motif) ? {motif:raw.motif} : {})}));
  }
  return Object.freeze(list);
}
export function moveExhibitionItem(items,id,step) {
  const from = items.findIndex(item=>item.id === id), to = from + step;
  if ((step !== -1 && step !== 1) || from < 0 || to < 0 || to >= items.length) return null;
  const next = items.slice();
  [next[from],next[to]] = [next[to],next[from]];
  return Object.freeze({items:Object.freeze(next),from,to});
}
const markup = `<style>
:host{display:block;color:#242017;font:16px/1.45 system-ui,sans-serif;--paper:#faf6ed;--ink:#211e19;--accent:#8d3127;--edge:#c9bda9}
*{box-sizing:border-box}
section{background:var(--paper);border:1px solid var(--edge);padding:clamp(.75rem,4vw,2rem);border-radius:1px;max-width:54rem}
header{border-bottom:1px solid var(--edge);padding-bottom:1rem}
small,.position{font:700 .72rem/1.3 ui-monospace,monospace;letter-spacing:.11em;text-transform:uppercase;color:#635348}
h2{font:500 clamp(1.7rem,5vw,2.75rem)/1.1 Georgia,serif;margin:.35rem 0 .5rem}
p{margin:0} ol{padding:.35rem 0 .35rem .7rem;margin:1.15rem 0;display:grid;gap:.65rem;border-left:3px solid var(--accent);list-style:none}
li{display:grid;grid-template-columns:auto auto minmax(0,1fr) auto;gap:.55rem;align-items:center;background:#fffdf8;border:0;border-bottom:1px solid #d7cdbb;border-left:3px solid transparent;min-width:0;padding:.55rem .6rem;box-shadow:0 2px 4px #52340512;overflow-wrap:anywhere}
li[data-moved]{border-left-color:#2a655c}
.position{background:#eee7d9;padding:.35rem;min-width:2.6rem;text-align:center;border-radius:2px}
.title{display:block;font:600 1.13rem/1.2 Georgia,serif} .note{display:block;color:#504739;font-size:.84rem;margin-top:.2rem}
.illustration{display:grid;place-items:center;width:56px;height:65px;background:#efe0cb;color:#6f3e33;border:1px solid #c7ab90;position:relative}
.illustration:after{content:'';position:absolute;inset:3px;border:1px dotted currentColor;opacity:.43;pointer-events:none}
.illustration[data-motif=lotus]{background:#e6ebdb;color:#34584d;border-color:#a2ad87}
.illustration[data-motif=lattice]{background:#f1d2a9;color:#6d411d;border-color:#bd9467}
.illustration svg{width:41px;height:47px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}
.illustration[hidden]{display:none}li:not(:has(.illustration:not([hidden]))){grid-template-columns:auto minmax(0,1fr) auto}
button:not([aria-disabled=true]):hover{background:#f1d8bd;border-color:#853e2d}
button:not([aria-disabled=true]):active{background:#e7c3a5}
.actions{display:flex;gap:.25rem} button{min-width:44px;min-height:44px;border:1px solid #a68668;border-radius:3px;background:#fdf8ef;color:#69251e;font-size:1.18rem;cursor:pointer}
button[aria-disabled=true]{color:#685c4b;background:#eee3d1;cursor:default}
button:focus-visible{outline:3px solid #245a54;outline-offset:2px}
output{min-height:1.4em;display:block;font-size:.9rem;border-top:1px solid var(--edge);padding-top:.6rem}
@media(max-width:480px){li{grid-template-columns:auto auto minmax(0,1fr);align-items:start}.actions{grid-column:3}.position{min-width:2rem}.illustration{width:38px;height:48px}.illustration svg{width:30px;height:35px}li:not(:has(.illustration:not([hidden]))){grid-template-columns:auto minmax(0,1fr)}li:not(:has(.illustration:not([hidden]))) .actions{grid-column:2}}
@media(forced-colors:active){li[data-moved]{border-left-color:Highlight}}
</style><section aria-labelledby="head"><header><small>INSTALLATION DESK · 04</small><h2 id="head">Exhibition sequence</h2><p>Set the order visitors will encounter the objects.</p></header><ol role="list" aria-label="Exhibition order"></ol><output aria-label="Sequence status" aria-live="polite" aria-atomic="true"></output></section>`;
export class ExhibitionSequence extends (globalThis.HTMLElement ?? class {}) {
  #items = Object.freeze([]);
  #root; #list; #status; #rows = new Map(); #motions = new Map();
  constructor() {
    super();
    this.#root = this.attachShadow({mode:'open'});
    this.#root.innerHTML = markup;
    this.#list = this.#root.querySelector('ol');
    this.#status = this.#root.querySelector('output');
  }
  connectedCallback(){this.#render();}
  disconnectedCallback(){ for (const motion of this.#motions.values()) motion.cancel(); this.#motions.clear(); }
  get items(){return this.#items;}
  set items(items){
    this.#items = normalizeExhibitionItems(items);
    this.#render();
    this.#status.textContent = this.#items.length ? '' : 'No objects to order.';
  }
  get value(){return Object.freeze({items:this.#items,order:Object.freeze(this.#items.map(item=>item.id))});}
  #row(item){
    const row = this.ownerDocument.createElement('li');
    row.innerHTML = '<span class="position" aria-hidden="true"></span><span class="illustration" hidden aria-hidden="true"><svg viewBox="0 0 64 72"><path /></svg></span><span><span class="title"></span><span class="note"></span></span><span class="actions"><button type="button">↑</button><button type="button">↓</button></span>';
    if (item.motif) {
      const illustration = row.querySelector('.illustration');
      illustration.hidden = false;
      illustration.dataset.motif = item.motif;
      illustration.querySelector('path').setAttribute('d',art[item.motif]);
    }
    row.querySelector('.title').textContent = item.title;
    row.querySelector('.note').textContent = item.note ?? '';
    [...row.querySelectorAll('button')].forEach((button,i)=>{
      const direction = i ? 'down' : 'up';
      button.setAttribute('aria-label',`Move ${item.title} ${direction}`);
      button.addEventListener('click',()=>this.#move(item.id,i ? 1 : -1,button));
    });
    return row;
  }
  #render(){
    for (const motion of this.#motions.values()) motion.cancel();
    this.#motions.clear();
    this.#rows = new Map(this.#items.map(item=>[item.id,this.#row(item)]));
    this.#list.replaceChildren(...this.#rows.values());
    this.#bounds();
    if (!this.#items.length) this.#status.textContent = 'No objects to order.';
  }
  #bounds(){
    this.#items.forEach(({id},i)=>{
      const row = this.#rows.get(id);
      row.querySelector('.position').textContent = String(i+1).padStart(2,'0');
      const [up,down] = row.querySelectorAll('button');
      up.setAttribute('aria-disabled',String(i === 0));
      down.setAttribute('aria-disabled',String(i === this.#items.length - 1));
    });
  }
  #move(id,step,button){
    const move = moveExhibitionItem(this.#items,id,step);
    if (!move) return;
    const row = this.#rows.get(id), other = this.#rows.get(this.#items[move.to].id);
    const animate = !this.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const involved = [row,other];
    const tops = animate ? involved.map(node=>node.getBoundingClientRect().top) : [];
    for (const node of involved) this.#motions.get(node)?.cancel();
    const focused = this.#root.activeElement === button;
    this.#items = move.items;
    if (step === -1) this.#list.insertBefore(other,row.nextSibling);
    else this.#list.insertBefore(other,row);
    this.#bounds();
    this.#list.querySelector('[data-moved]')?.removeAttribute('data-moved');
    row.setAttribute('data-moved','');
    if (focused && this.#root.activeElement !== button) button.focus({preventScroll:true});
    if (animate) involved.forEach((node,i)=>{
      const dy = tops[i] - node.getBoundingClientRect().top;
      if (!dy) return;
      const moved = node === row;
      const frames = moved ? [
        {transform:`translateY(${dy}px)`,offset:0},
        {transform:`translate(3px,${dy * .66}px)`, offset:.28},
        {transform:'none',offset:1}
      ] : [{transform:`translateY(${dy}px)`},{transform:'none'}];
      const motion = node.animate(frames,
        {duration:moved ? 300 : 255,delay:moved ? 0 : 26,fill:'backwards',easing:'cubic-bezier(.18,.68,.23,1)'});
      this.#motions.set(node,motion);
      motion.finished.catch(()=>{}).then(()=>{if(this.#motions.get(node)===motion)this.#motions.delete(node);});
    });
    this.#status.textContent = `${this.#items[move.to].title} moved to position ${move.to + 1} of ${this.#items.length}.`;
    this.dispatchEvent(new CustomEvent('exhibitionsequencechange',{bubbles:true,composed:true,
      detail:Object.freeze({...this.value,movedId:id,from:move.from,to:move.to})}));
  }
}
if (globalThis.customElements && !customElements.get('ll-exhibition-sequence')) {
  customElements.define('ll-exhibition-sequence',ExhibitionSequence);
}
