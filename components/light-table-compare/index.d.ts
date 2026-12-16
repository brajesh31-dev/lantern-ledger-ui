export interface LightTableImage {label:string;src?:string;alt?:string;}
export interface LightTableValue {readonly position:number;readonly left:Readonly<Required<LightTableImage>>;readonly right:Readonly<Required<LightTableImage>>;}
export interface LightTableChange extends LightTableValue {readonly source:'slider'|'stop'|'plate';}
export function normalizeRevealPosition(value:unknown):number;
export function revealPositionAt(clientX:number,left:number,width:number,current?:number):number;
export function normalizeLightTableImage(record:unknown,fallback?:string):Required<LightTableImage>;
export class LightTableCompare extends HTMLElement {
 get left():Readonly<Required<LightTableImage>>;set left(value:LightTableImage);
 get right():Readonly<Required<LightTableImage>>;set right(value:LightTableImage);
 position:number;readonly value:LightTableValue;
}
declare global {interface HTMLElementTagNameMap {'ll-light-table-compare':LightTableCompare;} interface HTMLElementEventMap {lighttablecomparechange:CustomEvent<LightTableChange>;} }
