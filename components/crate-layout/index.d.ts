export interface CratePlan {
 readonly caseWidth:number; readonly caseHeight:number; readonly objectWidth:number; readonly objectHeight:number;
}
export interface CrateFit {
 readonly plan:Readonly<CratePlan>; readonly rotation:0|90; readonly horizontalClearance:number;
 readonly verticalClearance:number; readonly fits:boolean;
}
export function crateClearance(plan:CratePlan,rotation?:0|90):Readonly<CrateFit>;
export class CrateLayout extends HTMLElement {
 get plan():Readonly<CratePlan>; set plan(value:CratePlan);
 readonly preview:Readonly<CrateFit>; readonly value:Readonly<CrateFit>|null;
}
declare global {
 interface HTMLElementTagNameMap {'ll-crate-layout':CrateLayout;}
 interface HTMLElementEventMap {cratelayoutchange:CustomEvent<Readonly<CrateFit>>;}
}
