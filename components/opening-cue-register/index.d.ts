export interface OpeningCue { readonly id:string; readonly title:string; readonly instruction:string; }
export interface OpeningCueState { readonly phase:'standby'|'live'|'held'|'complete'; readonly index:number; }
export type OpeningCueAction = 'go'|'hold'|'resume'|'reset';
export interface OpeningCueValue extends OpeningCueState { readonly cue:OpeningCue|null; }
export interface OpeningCueChange { readonly action:OpeningCueAction; readonly value:OpeningCueValue; }
export function normalizeOpeningCues(input:unknown):readonly OpeningCue[];
export function advanceOpeningCue(state:OpeningCueState,action:OpeningCueAction,count:number):Readonly<OpeningCueState>;
export class OpeningCueRegister extends HTMLElement {
 get cues():readonly OpeningCue[]; set cues(value:readonly OpeningCue[]);
 readonly value:Readonly<OpeningCueValue>;
}
declare global {
 interface HTMLElementTagNameMap {'ll-opening-cue-register':OpeningCueRegister;}
 interface HTMLElementEventMap {openingcuechange:CustomEvent<OpeningCueChange>;}
}
