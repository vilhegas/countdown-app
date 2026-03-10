'use client';

import { useMemo, useState } from 'react';
import { buildPredefinedEvents, buildYearEvents } from '@/data/events';
import {
  calculateDaysRemaining,
  generateSuggestion,
  getEasterDate,
} from '@/utils/dateHelpers';
import { Event, DisplayResult, SimulationInput } from '@/types/event';

export function useCountdown() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [customResult, setCustomResult] = useState<DisplayResult | null>(null);
  const [simulationResult, setSimulationResult] = useState<DisplayResult | null>(null);
  const [yearEvents, setYearEvents] = useState<Event[] | null>(null);
  const [simulatedYear, setSimulatedYear] = useState<number | null>(null);

  const events = useMemo(() => buildPredefinedEvents(), []);
  const visibleEvents = yearEvents ?? events;

  function clearDisplayStates() {
    setCustomResult(null);
    setSimulationResult(null);
  }

  function clearAllSelections() {
    setSelectedEvent(null);
    setCustomResult(null);
    setSimulationResult(null);
  }

  function handleEventSelect(event: Event) {
    setSelectedEvent(event);
    clearDisplayStates();
  }

  function handleCustomSubmit(date: string) {
    const parsedDate = new Date(`${date}T00:00:00`);
    const result = calculateDaysRemaining(parsedDate);

    setCustomResult({
      name: 'Data personalizada',
      result,
    });

    setSelectedEvent(null);
    setSimulationResult(null);
  }

  function handleTodaySimulationSubmit(input: SimulationInput) {
    const parsedDate = new Date(`${input.date}T00:00:00`);
    const result = calculateDaysRemaining(parsedDate, new Date());

    setSimulationResult({
      name: `${input.name} (simulação de hoje)`,
      result,
    });

    setSelectedEvent(null);
    setCustomResult(null);
  }

  function handleYearSimulation(year: number) {
    const simulatedEvents = buildYearEvents(year);

    setYearEvents(simulatedEvents);
    setSimulatedYear(year);
    clearAllSelections();
  }

  function resetYearSimulation() {
    setYearEvents(null);
    setSimulatedYear(null);
    setSelectedEvent(null);
  }

  function handleSuggestion() {
    if (!selectedEvent?.isRecurring) return;

    const currentDate = selectedEvent.date;
    const nextYear = currentDate.getFullYear() + 1;

    let nextDate: Date;

    if (selectedEvent.id.includes('easter')) {
      nextDate = getEasterDate(nextYear);
    } else {
      nextDate = new Date(nextYear, currentDate.getMonth(), currentDate.getDate());
    }

    setSelectedEvent({
      ...selectedEvent,
      date: nextDate,
    });
  }

  const displayResult = useMemo<DisplayResult | null>(() => {
    if (selectedEvent) {
      return {
        name: selectedEvent.name,
        result: calculateDaysRemaining(selectedEvent.date),
      };
    }

    return simulationResult ?? customResult;
  }, [selectedEvent, simulationResult, customResult]);

  const enrichedResult = useMemo<DisplayResult | null>(() => {
    if (!displayResult) return null;

    if (selectedEvent?.isRecurring && displayResult.result.isPast) {
      return {
        ...displayResult,
        result: {
          ...displayResult.result,
          suggestion: generateSuggestion(selectedEvent.name),
        },
      };
    }

    return displayResult;
  }, [displayResult, selectedEvent]);

  return {
    selectedEvent,
    visibleEvents,
    simulatedYear,
    yearEvents,
    enrichedResult,
    handleEventSelect,
    handleCustomSubmit,
    handleTodaySimulationSubmit,
    handleYearSimulation,
    resetYearSimulation,
    handleSuggestion,
  };
}