export const MILEAGE_H1_2026 = 0.725;
export const MILEAGE_H2_2026 = 0.76;

export function mileageDeduction(milesH1: number, milesH2: number): number {
  return Math.max(0, milesH1) * MILEAGE_H1_2026 + Math.max(0, milesH2) * MILEAGE_H2_2026;
}
