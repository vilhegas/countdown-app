'use client';

import { useState } from 'react';

interface YearSimulationFormProps {
  onSubmit: (year: number) => void;
}

export function YearSimulationForm({ onSubmit }: YearSimulationFormProps) {
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(String(currentYear));
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedYear = Number(year);

    if (!parsedYear || parsedYear < 1900 || parsedYear > 3000) {
      setError('Digite um ano válido');
      return;
    }

    setError('');
    onSubmit(parsedYear);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <label htmlFor="simulationYear" className="sr-only">
          Escolha um ano
        </label>
        <input
          id="simulationYear"
          type="number"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          min={1900}
          max={3000}
          placeholder="Ex: 2030"
          className="w-full px-4 py-3 rounded-xl border border-white/60 bg-white/90
                     focus:border-purple-500 focus:ring-2 focus:ring-purple-200
                     outline-none transition-all"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-fuchsia-600
                   text-white font-medium rounded-xl hover:opacity-95 transition-all"
      >
        Simular ano
      </button>
    </form>
  );
}