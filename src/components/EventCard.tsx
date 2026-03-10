'use client';

import { Event } from '@/types/event';

interface EventCardProps {
  event: Event;
  onSelect: (event: Event) => void;
  isSelected: boolean;
}

export function EventCard({ event, onSelect, isSelected }: EventCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      className={`
        relative overflow-hidden rounded-2xl p-5 transition-all duration-300 border
        ${isSelected
          ? 'ring-2 ring-offset-2 ring-slate-500 scale-[1.02] shadow-md border-slate-200'
          : 'hover:scale-[1.02] hover:shadow-md border-transparent'
        }
        ${event.color}
      `}
    >
      <div className="flex flex-col items-center gap-2">
        <span className="text-4xl" role="img" aria-label={event.name}>
          {event.icon}
        </span>
        <span className="font-semibold text-gray-800 text-lg">
          {event.name}
        </span>
      </div>

      <div className="absolute inset-0 bg-white opacity-0 hover:opacity-10 transition-opacity" />
    </button>
  );
}