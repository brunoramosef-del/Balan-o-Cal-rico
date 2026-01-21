
export interface CalorieEntry {
  id: string;
  date: string;
  consumed: number;
  burned: number;
  net: number; // Burned - Consumed
}

export interface ChartDataPoint {
  date: string;
  net: number;
  goal: number;
}
