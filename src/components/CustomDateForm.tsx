'use client';

import { useState } from 'react';
import { CustomDateRange } from '@/types/event';

interface CustomDateFormProps {
  onSubmit: (data: CustomDateRange) => void;
}

export function CustomDateForm({ onSubmit }: CustomDateFormProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!startDate || !endDate) {
      setError('Selecione as duas datas');
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start) {
      setError('A data final não pode ser anterior à data inicial');
      return;
    }

    if (startDate === endDate) {
      setError('As datas não podem ser iguais');
      return;
    }

    setError('');

    onSubmit({
      startDate,
      endDate
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Data inicial
        </label>

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 
          focus:border-slate-500 focus:ring-2 focus:ring-slate-200 outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Data final
        </label>

        <input
          type="date"
          value={endDate}
          min={startDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 
          focus:border-slate-500 focus:ring-2 focus:ring-slate-200 outline-none"
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full py-3 px-6 bg-slate-900 text-white font-medium rounded-xl
        hover:bg-slate-800 transition-all"
      >
        Calcular diferença
      </button>

    </form>
  );
}