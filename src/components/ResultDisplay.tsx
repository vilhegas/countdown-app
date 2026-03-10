'use client';

import { CalculationResult } from '@/types/event';
import { formatDate } from '@/utils/dateHelpers';

interface ResultDisplayProps {
  eventName: string;
  result: CalculationResult;
  onSuggestionClick?: () => void;
}

export function ResultDisplay({ eventName, result, onSuggestionClick }: ResultDisplayProps) {
  const { daysRemaining, targetDate, isPast, message, suggestion } = result;

  const bgColor = isPast ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-200';
  const textColor = isPast ? 'text-amber-900' : 'text-blue-900';
  const numberColor = isPast ? 'text-amber-600' : 'text-blue-600';

  return (
    <div className={`
      animate-[slideUp_0.4s_ease-out] rounded-2xl border-2 p-8 text-center
      ${bgColor}
    `}>
      <h3 className={`text-lg font-medium mb-2 ${textColor}`}>
        {eventName}
      </h3>
      
      <div className={`text-5xl font-bold mb-2 ${numberColor}`}>
        {daysRemaining}
        <span className="text-2xl ml-2 font-normal">
          {daysRemaining === 1 ? 'dia' : 'dias'}
        </span>
      </div>

      <p className={`text-sm mb-4 ${isPast ? 'text-amber-700' : 'text-blue-700'}`}>
        {isPast ? 'Já passou' : 'Faltam'}
      </p>

      <p className={`text-lg font-medium mb-2 ${textColor}`}>
        {message}
      </p>

      <p className="text-gray-600 text-sm">
        {formatDate(targetDate)}
      </p>

      {suggestion && onSuggestionClick && (
        <button
          onClick={onSuggestionClick}
          className="mt-6 text-sm text-blue-600 hover:text-blue-800 underline 
                     cursor-pointer transition-colors"
        >
          {suggestion}
        </button>
      )}
    </div>
  );
}