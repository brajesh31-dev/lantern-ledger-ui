export interface AccessionLabel {title:string;accessionId:string;provenance?:string;}
export interface AccessionLabelExport {readonly label:Readonly<Required<AccessionLabel>>;readonly text:string;readonly method:'copy'|'download';}
export function normalizeAccessionLabel(value:unknown):Required<AccessionLabel>|null;
export function formatAccessionLabel(value:unknown):string;
export function accessionLabelFilename(value:unknown):string;
export class AccessionLabelComposer extends HTMLElement {
 get label():Readonly<Required<AccessionLabel>>|null;set label(value:AccessionLabel);
 readonly value:Readonly<Required<AccessionLabel>>|null;
 readonly exportText:string;
}
declare global {interface HTMLElementTagNameMap {'ll-accession-label-composer':AccessionLabelComposer;} interface HTMLElementEventMap {accessionlabelexport:CustomEvent<AccessionLabelExport>;} }
