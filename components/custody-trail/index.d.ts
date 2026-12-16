export type CustodyEvidence = 'confirmed'|'approximate'|'unverified';
export interface CustodyRecord {
  readonly id: string;
  readonly title: string;
  readonly dateLabel: string;
  readonly evidence: CustodyEvidence;
  readonly description: string;
  readonly source: string;
}
export interface CustodyValue { readonly confirmedOnly:boolean; readonly record:CustodyRecord|null }
export interface CustodyChange { readonly action:'filter'|'select'; readonly value:Readonly<CustodyValue> }
export function normalizeCustodyRecords(input:unknown):readonly CustodyRecord[];
export function chooseCustodyRecord(records:readonly CustodyRecord[],selectedId:string|null,confirmedOnly?:boolean):CustodyRecord|null;
export class CustodyTrail extends HTMLElement {
  get records():readonly CustodyRecord[];
  set records(value:readonly CustodyRecord[]);
  readonly value:Readonly<CustodyValue>;
}
declare global {
  interface HTMLElementTagNameMap {'ll-custody-trail':CustodyTrail;}
  interface HTMLElementEventMap {custodytrailchange:CustomEvent<CustodyChange>;}
}
