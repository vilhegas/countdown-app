import { CalculationResult } from '@/types/event';

export function calculateDaysRemaining(targetDate: Date): CalculationResult {
  const today = new Date();
  const normalizedToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const normalizedTarget = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
  
  const diffTime = normalizedTarget.getTime() - normalizedToday.getTime();
  const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const isPast = daysRemaining < 0;
  
  const message = generateMessage(daysRemaining, isPast);
  
  return {
    daysRemaining: Math.abs(daysRemaining),
    targetDate: normalizedTarget,
    isPast,
    message,
  };
}

function generateMessage(days: number, isPast: boolean): string {
  const absoluteDays = Math.abs(days);
  
  if (isPast) {
    if (absoluteDays === 0) return 'É hoje! Mas o dia já está acabando...';
    return `Este evento já passou há ${absoluteDays} ${absoluteDays === 1 ? 'dia' : 'dias'}.`;
  }
  
  if (absoluteDays === 0) return '🎉 É hoje! Aproveite!';
  if (absoluteDays === 1) return 'Só falta 1 dia! Prepare-se!';
  if (absoluteDays <= 7) return `Faltam ${absoluteDays} dias! Está chegando!`;
  if (absoluteDays <= 30) return `Faltam ${absoluteDays} dias. Logo logo chega!`;
  return `Faltam ${absoluteDays} dias. Planeje com calma!`;
}

export function getEasterDate(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  
  return new Date(year, month, day);
}

export function getNextOccurrence(month: number, day: number): Date {
  const today = new Date();
  const currentYear = today.getFullYear();
  let date = new Date(currentYear, month, day);
  const normalizedToday = new Date(currentYear, today.getMonth(), today.getDate());
  
  if (date < normalizedToday) {
    date = new Date(currentYear + 1, month, day);
  }
  
  return date;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function generateSuggestion(eventName: string, month: number, day: number): string {
  const nextDate = getNextOccurrence(month, day);
  const nextYear = nextDate.getFullYear();
  return `Que tal planejar o ${eventName} de ${nextYear}? Será em ${formatDate(nextDate)}.`;
}