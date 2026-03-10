'use client';

import { useState, useMemo } from 'react';
import { Event, CalculationResult, CustomEventInput } from '@/types/event';
import { EventCard } from '@/components/EventCard';
import { CustomDateForm } from '@/components/CustomDateForm';
import { ResultDisplay } from '@/components/ResultDisplay';
import { 
  calculateDaysRemaining, 
  getEasterDate, 
  getNextOccurrence,
  generateSuggestion 
} from '@/utils/dateHelpers';

const PREDEFINED_EVENTS: Event[] = [
  {
    id: 'christmas',
    name: 'Natal',
    date: getNextOccurrence(11, 25),
    isRecurring: true,
    icon: '🎄',
    color: 'bg-red-100 hover:bg-red-200',
  },
  {
    id: 'newyear',
    name: 'Ano Novo',
    date: getNextOccurrence(0, 1),
    isRecurring: true,
    icon: '🎆',
    color: 'bg-purple-100 hover:bg-purple-200',
  },
  {
    id: 'easter',
    name: 'Páscoa',
    date: getEasterDate(new Date().getFullYear()),
    isRecurring: true,
    icon: '🐰',
    color: 'bg-pink-100 hover:bg-pink-200',
  },
];

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [customResult, setCustomResult] = useState<{
    name: string;
    result: CalculationResult;
  } | null>(null);

  const events = useMemo(() => {
    return PREDEFINED_EVENTS.map(event => {
      if (event.id === 'easter') {
        return { ...event, date: getEasterDate(new Date().getFullYear()) };
      }
      return event;
    });
  }, []);

  const handleEventSelect = (event: Event) => {
    setSelectedEvent(event);
    setCustomResult(null);
  };

  const handleCustomSubmit = (input: CustomEventInput) => {
    const date = new Date(input.date);
    const result = calculateDaysRemaining(date);
    
    setCustomResult({
      name: input.name,
      result,
    });
    setSelectedEvent(null);
  };

  const handleSuggestion = () => {
    if (!selectedEvent?.isRecurring) return;
    
    const current = selectedEvent.date;
    const nextYear = current.getFullYear() + 1;
    
    let nextDate: Date;
    if (selectedEvent.id === 'easter') {
      nextDate = getEasterDate(nextYear);
    } else {
      nextDate = new Date(nextYear, current.getMonth(), current.getDate());
    }
    
    setSelectedEvent({
      ...selectedEvent,
      date: nextDate,
    });
  };

  const displayResult = selectedEvent 
    ? {
        name: selectedEvent.name,
        result: calculateDaysRemaining(selectedEvent.date),
      }
    : customResult;

  const enrichedResult = displayResult && selectedEvent?.isRecurring && displayResult.result.isPast
    ? {
        ...displayResult,
        result: {
          ...displayResult.result,
          suggestion: generateSuggestion(
            selectedEvent.name,
            selectedEvent.date.getMonth(),
            selectedEvent.date.getDate()
          ),
        },
      }
    : displayResult;

  return (
    <main className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Contador de Dias
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Descubra quanto tempo falta para as datas mais especiais do ano
        </p>
      </header>

      <section className="mb-12">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 text-center">
          Datas Comemorativas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onSelect={handleEventSelect}
              isSelected={selectedEvent?.id === event.id}
            />
          ))}
        </div>
      </section>

      <div className="flex items-center gap-4 mb-12">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-gray-400 text-sm">ou</span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <section className="max-w-md mx-auto mb-12">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 text-center">
          Data Personalizada
        </h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <CustomDateForm onSubmit={handleCustomSubmit} />
        </div>
      </section>

      {enrichedResult && (
        <section className="max-w-md mx-auto">
          <ResultDisplay
            eventName={enrichedResult.name}
            result={enrichedResult.result}
            onSuggestionClick={selectedEvent?.isRecurring ? handleSuggestion : undefined}
          />
        </section>
      )}

      {!enrichedResult && (
        <div className="text-center text-gray-400 py-12 animate-[fadeIn_0.5s_ease-out]">
          <p className="text-lg">Selecione uma data para começar</p>
        </div>
      )}
    </main>
  );
}