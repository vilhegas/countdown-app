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
      onClick={() => onSelect(event)}
      className={`
        relative overflow-hidden rounded-2xl p-6 transition-all duration-300
        ${isSelected 
          ? 'ring-2 ring-offset-2 ring-blue-500 scale-105 shadow-lg' 
          : 'hover:scale-105 hover:shadow-lg'
        }
        ${event.color}
      `}
    >
      <div className="flex flex-col items-center gap-3">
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