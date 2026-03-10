'use client';

import { useState } from 'react';
import { CustomEventInput } from '@/types/event';

interface CustomDateFormProps {
  onSubmit: (data: CustomEventInput) => void;
}

export function CustomDateForm({ onSubmit }: CustomDateFormProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('Digite um nome para o evento');
      return;
    }
    if (!date) {
      setError('Selecione uma data');
      return;
    }
    
    setError('');
    onSubmit({ name: name.trim(), date });
    setName('');
    setDate('');
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label 
          htmlFor="eventName" 
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Nome do Evento
        </label>
        <input
          id="eventName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Aniversário da Maria"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 
                     focus:ring-2 focus:ring-blue-200 transition-all outline-none
                     placeholder:text-gray-400"
          maxLength={50}
        />
      </div>

      <div>
        <label 
          htmlFor="eventDate" 
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Data do Evento
        </label>
        <input
          id="eventDate"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={today}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 
                     focus:ring-2 focus:ring-blue-200 transition-all outline-none"
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm animate-[fadeIn_0.3s_ease-out]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full py-3 px-6 bg-gray-900 text-white font-medium rounded-xl
                   hover:bg-gray-800 active:scale-95 transition-all duration-200
                   focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
      >
        Calcular Dias
      </button>
    </form>
  );
}