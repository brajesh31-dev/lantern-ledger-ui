export interface ExhibitionItem { readonly id:string; readonly title:string; readonly note?:string; readonly motif?:'drum'|'lotus'|'lattice'; }
export interface ExhibitionSnapshot { readonly items:readonly ExhibitionItem[]; readonly order:readonly string[]; }
export interface ExhibitionSequenceChange extends ExhibitionSnapshot { readonly movedId:string; readonly from:number; readonly to:number; }
export function normalizeExhibitionItems(items:unknown):readonly ExhibitionItem[];
export function moveExhibitionItem(items:readonly ExhibitionItem[],id:string,step:-1|1):Readonly<{items:readonly ExhibitionItem[];from:number;to:number}>|null;
export class ExhibitionSequence extends HTMLElement {
  items:readonly ExhibitionItem[];
  readonly value:ExhibitionSnapshot;
}
declare global {
  interface HTMLElementTagNameMap { 'll-exhibition-sequence':ExhibitionSequence; }
  interface HTMLElementEventMap { 'exhibitionsequencechange':CustomEvent<ExhibitionSequenceChange>; }
}
