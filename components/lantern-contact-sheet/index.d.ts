export type LanternHue='apricot'|'petal'|'celadon'|'ink'|'honey'|'plum';
export interface LanternRecord {id:string;title:string;category:string;description?:string;image?:string;alt?:string;hue?:LanternHue;}
export interface LanternSheetValue {readonly category:string;readonly records:readonly Readonly<Required<LanternRecord>>[];readonly openId:string|null;}
export interface LanternSheetChange extends LanternSheetValue {readonly action:'filter'|'open'|'previous'|'next'|'close';}
export function normalizeLanternRecords(records:unknown):Required<LanternRecord>[];
export function filterLanternRecords(records:unknown,category?:string):Required<LanternRecord>[];
export class LanternContactSheet extends HTMLElement {
 get records():Required<LanternRecord>[];set records(records:LanternRecord[]);
 category:string;
 readonly value:LanternSheetValue;
}
declare global {interface HTMLElementTagNameMap {'ll-lantern-contact-sheet':LanternContactSheet;} interface HTMLElementEventMap {lanterncontactsheetchange:CustomEvent<LanternSheetChange>;} }
