const DEFAULT_OFFSET = -16;
export function mountingMargins(offset) {
  if (!Number.isInteger(offset) || offset < -40 || offset > 40) {
    throw new RangeError('Label offset must be a whole number from -40 to 40 mm.');
  }
  const n = offset === 0 ? 0 : offset;
  return Object.freeze({offset:n, leftMargin:50+n, rightMargin:50-n});
}

const signed = n => n === 0 ? 'Centered' : Math.abs(n) + ' mm ' + (n < 0 ? 'left' : 'right');
const styles = `
:host{display:block;color:var(--ll-gauge-ink,#273533);font:1rem/1.5 system-ui,sans-serif}
*{box-sizing:border-box}
.work{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(18px,4vw,54px);align-items:center;border-top:1px solid #a6a199;padding-top:1rem}
figure{margin:0;background:#e6ddce;border:1px solid #b5a690;box-shadow:inset 0 0 52px #81634415}
svg{display:block;width:100%;height:auto}figcaption{padding:.8rem 1rem;border-top:1px solid #b5a690;font:11px ui-monospace,monospace;letter-spacing:.07em}
.kicker{font:600 11px ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#694339}
label{display:block;font-weight:700;margin:.8rem 0 .55rem}
input{display:block;width:100%;margin:0;min-height:44px;accent-color:var(--ll-gauge-accent,#9a3e32)}
input:focus-visible,button:focus-visible{outline:3px solid var(--ll-gauge-accent,#9a3e32);outline-offset:3px}
.ends{display:flex;justify-content:space-between;font:11px ui-monospace,monospace;color:#5a453e}
output{display:block;margin:1rem 0;font:1.15rem Georgia,serif}
.controls{display:flex;gap:.5rem;flex-wrap:wrap}
button{min-height:44px;padding:.55rem .9rem;border:1px solid #273533;background:#273533;color:#fffdf5;font:inherit}
button[type=button]{background:transparent;color:inherit}
.receipt{border-top:1px solid #b1a79b;margin-top:1.35rem;padding-top:.7rem;min-height:3.3rem;font-size:.92rem}
@media(max-width:650px){.work{grid-template-columns:1fr}}
@media(forced-colors:active){input:focus-visible,button:focus-visible{outline-color:Highlight}}
`;
const markup = "<section class=\"work\" aria-label=\"Mounting gauge workbench\"><figure><svg viewBox=\"0 0 580 370\" role=\"img\" aria-label=\"A paper label sliding along a ruled mounting board\">\n  <defs><pattern id=\"tick\" width=\"11\" height=\"20\" patternUnits=\"userSpaceOnUse\"><path d=\"M.5 0v10\" stroke=\"#625247\" stroke-width=\"1\"/></pattern><pattern id=\"grid\" width=\"22\" height=\"22\" patternUnits=\"userSpaceOnUse\"><path d=\"M22 0H0V22\" fill=\"none\" stroke=\"#786a5e\" stroke-opacity=\".20\" stroke-width=\"1\"/></pattern><filter id=\"shade\" width=\"135%\" height=\"165%\" x=\"-12%\" y=\"-20%\"><feDropShadow dx=\"2\" dy=\"5\" stdDeviation=\"4\" flood-color=\"#4d3f2b\" flood-opacity=\".23\"/></filter></defs>\n  <rect x=\"54\" y=\"44\" width=\"472\" height=\"276\" fill=\"#f4ebda\" stroke=\"#796759\"/><rect x=\"70\" y=\"65\" width=\"440\" height=\"232\" fill=\"url(#grid)\"/>\n  <rect x=\"70\" y=\"76\" width=\"440\" height=\"20\" fill=\"url(#tick)\"/>\n  <path d=\"M290 73v194\" stroke=\"#9a3e32\" stroke-width=\"1.5\" stroke-dasharray=\"6 5\"/>\n  <text x=\"202\" y=\"113\" text-anchor=\"middle\" fill=\"#4f4036\" font-family=\"monospace\" font-size=\"12\">−40</text><text x=\"290\" y=\"113\" text-anchor=\"middle\" fill=\"#8f3126\" font-family=\"monospace\" font-size=\"12\">0</text><text x=\"378\" y=\"113\" text-anchor=\"middle\" fill=\"#4f4036\" font-family=\"monospace\" font-size=\"12\">+40</text>\n  <g data-card><rect x=\"180\" y=\"148\" width=\"220\" height=\"108\" rx=\"2\" fill=\"#fffdf5\" stroke=\"#907d6b\" filter=\"url(#shade)\"/>\n  <path d=\"M195 172h190M195 231h190\" stroke=\"#b3a494\"/><path d=\"M290 136v12\" stroke=\"#9a3e32\" stroke-width=\"2\"/>\n  <text x=\"195\" y=\"189\" fill=\"#75463b\" font-family=\"monospace\" font-size=\"11\">LL–07 / OBJECT LABEL</text><text x=\"195\" y=\"215\" fill=\"#283531\" font-family=\"Georgia,serif\" font-size=\"20\">Sorrel paper lantern</text></g>\n  <path d=\"M85 278h410\" stroke=\"#786659\"/><circle data-mark cx=\"290\" cy=\"278\" r=\"5\" fill=\"#9a3e32\" visibility=\"hidden\"/>\n</svg><figcaption>FIG. 07 · CENTERLINE / MILLIMETRES</figcaption></figure><form><p class=\"kicker\">Layout before mounting</p><label for=\"offset\">Label offset</label><input id=\"offset\" type=\"range\" min=\"-40\" max=\"40\" step=\"1\" aria-describedby=\"margins\"><div class=\"ends\" aria-hidden=\"true\"><span>−40 mm</span><span>Center</span><span>+40 mm</span></div><output for=\"offset\" id=\"margins\" aria-live=\"off\"></output><div class=\"controls\"><button type=\"submit\">Record position</button><button type=\"button\">Reset draft</button></div><p class=\"receipt\" role=\"status\"></p></form></section>";
export class MountingGauge extends (globalThis.HTMLElement ?? class {}) {
  #value = mountingMargins(DEFAULT_OFFSET);
  #ready = false;
  #animation;
  get value() { return this.#value; }
  set offset(offset) {
    this.#value = mountingMargins(offset);
    if (this.#ready) {
      this.shadowRoot.querySelector('input').value = this.#value.offset;
      this.#draw();
      this.#record('Position set: ' + signed(this.#value.offset) + '.', false);
    }
  }
  get offset() { return this.#value.offset; }
  connectedCallback() {
    if (this.#ready) return;
    const root = this.attachShadow({mode:'open'});
    root.innerHTML = '<style>' + styles + '</style>' + markup;
    const input = root.querySelector('input');
    input.value = this.#value.offset;
    input.addEventListener('input', () => this.#draw());
    root.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      const next = mountingMargins(input.valueAsNumber);
      const changed = next.offset !== this.#value.offset;
      this.#value = next;
      this.#record('Recorded: ' + signed(next.offset) + '.', changed);
      if (changed) this.dispatchEvent(new CustomEvent('mountinggaugechange',{bubbles:true,composed:true,detail:next}));
    });
    const reset = () => {
      input.value = this.#value.offset;
      this.#draw();
      root.querySelector('.receipt').textContent = 'Draft reset to ' + signed(this.#value.offset) + '.';
    };
    root.querySelector('button[type=button]').addEventListener('click',reset);
    root.querySelector('form').addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();reset()}});
    this.#ready = true;
    this.#draw();
    this.#record('Reference position: ' + signed(this.#value.offset) + '.', false);
  }
  #draw() {
    const root = this.shadowRoot;
    const input = root.querySelector('input');
    const draft = mountingMargins(input.valueAsNumber);
    root.querySelector('[data-card]').setAttribute('transform','translate('+(2.2*draft.offset)+' 0)');
    input.setAttribute('aria-valuetext',signed(draft.offset));
    root.querySelector('output').textContent = draft.leftMargin+' mm left margin · '+draft.rightMargin+' mm right margin';
  }
  #record(message, play) {
    const root = this.shadowRoot;
    const mark = root.querySelector('[data-mark]');
    this.#animation?.cancel();
    mark.setAttribute('cx',290+2.2*this.#value.offset);
    mark.setAttribute('visibility','visible');
    root.querySelector('.receipt').textContent = message;
    if(play && this.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      this.#animation=mark.animate([{opacity:.25},{opacity:1}],{duration:180,easing:'ease-out'});
    }
  }
}
if (globalThis.customElements && !customElements.get('ll-mounting-gauge')) {
  customElements.define('ll-mounting-gauge',MountingGauge);
}
