export interface ExposurePlan {
  illuminance: number;
  hoursPerDay: number;
  days: number;
  allowance: number;
}
export interface ExposureResult extends ExposurePlan {
  totalLuxHours: number;
  remainingLuxHours: number;
  ratio: number;
  relation: 'under'|'equal'|'over';
}
export function estimateExposure(input: ExposurePlan): Readonly<ExposureResult>;
export class ExposureLedger extends HTMLElement {
  get plan(): Readonly<ExposurePlan>;
  set plan(input: ExposurePlan);
  readonly value: Readonly<ExposureResult>;
}
declare global {
  interface HTMLElementTagNameMap { 'll-exposure-ledger': ExposureLedger; }
  interface HTMLElementEventMap { exposureledgerchange: CustomEvent<Readonly<ExposureResult>>; }
}
