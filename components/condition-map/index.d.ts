export type ConditionState = 'unexamined'|'stable'|'monitor'|'attention';
export interface RegionDefinition { readonly id:string; readonly label:string; readonly x:number; readonly y:number; }
export interface ConditionRegion { readonly id:string; readonly label:string; readonly state:ConditionState; readonly note:string; }
export interface ConditionValue { readonly objectId:string; readonly selectedRegion:string; readonly regions:readonly ConditionRegion[]; }
export interface ConditionMapChange { readonly value:ConditionValue; readonly action:'select'|'review'; readonly source:'map'|'button'|'form'; }
export declare const REGIONS: readonly RegionDefinition[];
export declare const STATES: Readonly<Record<ConditionState,string>>;
export declare function nearestRegion(x:number,y:number):string|null;
export declare function normalizeState(value:unknown):ConditionState;
export declare function normalizeNote(value:unknown):string;
export declare function normalizeObjectId(value:unknown):string;
export declare class ConditionMap extends HTMLElement {
  objectId:string;
  readonly value:ConditionValue;
  readonly exportText:string;
}
declare global {
  interface HTMLElementTagNameMap {'ll-condition-map':ConditionMap;}
  interface HTMLElementEventMap {'conditionmapchange':CustomEvent<ConditionMapChange>;}
}
