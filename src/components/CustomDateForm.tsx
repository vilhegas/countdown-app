'use client';

import { useState } from 'react';

interface CustomDateFormProps {
  onSubmit: (date: string) => void;
}

export function CustomDateForm({ onSubmit }: CustomDateFormProps) {
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date) {
      setError('Selecione uma data');
      return;
    }

    setError('');
    onSubmit(date);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="customDate"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Escolha qualquer data
        </label>
        <input
          id="customDate"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-slate-500
                     focus:ring-2 focus:ring-slate-200 transition-all outline-none"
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
                   hover:bg-slate-800 active:scale-[0.99] transition-all duration-200"
      >
        Calcular data
      </button>
    </form>
  );
}