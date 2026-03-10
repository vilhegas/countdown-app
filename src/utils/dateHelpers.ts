const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function normalizeDate(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function calculateDaysRemaining(targetDate: Date, baseDate: Date = new Date()) {
  const normalizedBase = normalizeDate(baseDate);
  const normalizedTarget = normalizeDate(targetDate);

  const diffTime = normalizedTarget.getTime() - normalizedBase.getTime();
  const daysRemaining = Math.ceil(diffTime / MS_PER_DAY);

  const isPast = daysRemaining < 0;
  const isToday = daysRemaining === 0;

  let message = '';

  if (isToday) {
    message = 'É hoje!';
  } else if (isPast) {
    message = 'Essa data já passou';
  } else if (daysRemaining === 1) {
    message = 'Falta 1 dia';
  } else {
    message = `Faltam ${daysRemaining} dias`;
  }

  return {
    daysRemaining: Math.abs(daysRemaining),
    targetDate: normalizedTarget,
    isPast,
    message,
  };
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export function getNextOccurrence(month: number, day: number, baseDate: Date = new Date()) {
  const year = baseDate.getFullYear();
  const today = normalizeDate(baseDate);

  let target = new Date(year, month, day);

  if (normalizeDate(target) < today) {
    target = new Date(year + 1, month, day);
  }

  return target;
}

export function getChristmasDate(year: number) {
  return new Date(year, 11, 25);
}

export function getNewYearDate(year: number) {
  return new Date(year, 0, 1);
}

// Algoritmo simples para calcular a Páscoa
export function getEasterDate(year: number) {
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
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return new Date(year, month - 1, day);
}

export function generateSuggestion(eventName: string) {
  return `Ver próxima data de ${eventName}`;
}