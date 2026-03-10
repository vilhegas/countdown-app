export interface Event {
  id: string;
  name: string;
  date: Date;
  isRecurring?: boolean;
  icon: string;
  color: string;
}

export interface CalculationResult {
  daysRemaining: number;
  targetDate: Date;
  isPast: boolean;
  message: string;
  suggestion?: string;
}

export interface CustomEventInput {
  name: string;
  date: string;
}