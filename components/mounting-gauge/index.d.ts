export interface MountingPosition {
  readonly offset: number;
  readonly leftMargin: number;
  readonly rightMargin: number;
}
export function mountingMargins(offset: number): Readonly<MountingPosition>;
export class MountingGauge extends HTMLElement {
  get offset(): number;
  set offset(value: number);
  readonly value: Readonly<MountingPosition>;
}
declare global {
  interface HTMLElementTagNameMap { 'll-mounting-gauge': MountingGauge; }
  interface HTMLElementEventMap { mountinggaugechange: CustomEvent<Readonly<MountingPosition>>; }
}
