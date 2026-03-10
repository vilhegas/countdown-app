import { Event } from '@/types/event';
import {
  getChristmasDate,
  getNewYearDate,
  getEasterDate,
  getNextOccurrence,
} from '@/utils/dateHelpers';

export function buildPredefinedEvents(baseDate: Date = new Date()): Event[] {
  const currentYear = baseDate.getFullYear();

  return [
    {
      id: 'christmas',
      name: 'Natal',
      date: getNextOccurrence(11, 25, baseDate),
      isRecurring: true,
      icon: '🎄',
      color: 'bg-red-100 hover:bg-red-200',
    },
    {
      id: 'newyear',
      name: 'Ano Novo',
      date: getNextOccurrence(0, 1, baseDate),
      isRecurring: true,
      icon: '🎆',
      color: 'bg-purple-100 hover:bg-purple-200',
    },
    {
      id: 'easter',
      name: 'Páscoa',
      date: getEasterDate(currentYear),
      isRecurring: true,
      icon: '🐰',
      color: 'bg-pink-100 hover:bg-pink-200',
    },
  ];
}

export function buildYearEvents(year: number): Event[] {
  return [
    {
      id: `christmas-${year}`,
      name: `Natal ${year}`,
      date: getChristmasDate(year),
      isRecurring: true,
      icon: '🎄',
      color: 'bg-red-100 hover:bg-red-200',
    },
    {
      id: `newyear-${year}`,
      name: `Ano Novo ${year}`,
      date: getNewYearDate(year),
      isRecurring: true,
      icon: '🎆',
      color: 'bg-purple-100 hover:bg-purple-200',
    },
    {
      id: `easter-${year}`,
      name: `Páscoa ${year}`,
      date: getEasterDate(year),
      isRecurring: true,
      icon: '🐰',
      color: 'bg-pink-100 hover:bg-pink-200',
    },
  ];
}