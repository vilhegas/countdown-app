'use client';

import { useState } from 'react';
import { SimulationInput } from '@/types/event';

interface TodaySimulationFormProps {
  onSubmit: (data: SimulationInput) => void;
}

export function TodaySimulationForm({ onSubmit }: TodaySimulationFormProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError('Digite um nome para a simulação');
      return;
    }

    if (!date) {
      setError('Selecione uma data');
      return;
    }

    if (date < today) {
      setError('Você só pode simular hoje ou datas futuras');
      return;
    }

    setError('');
    onSubmit({
      name: name.trim(),
      date,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="simulationName" className="block text-sm font-medium text-gray-700 mb-1">
          Nome da Simulação
        </label>
        <input
          id="simulationName"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Minha viagem"
          maxLength={50}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
        />
      </div>

      <div>
        <label htmlFor="simulationDate" className="block text-sm font-medium text-gray-700 mb-1">
          Data da Simulação
        </label>
        <input
          id="simulationDate"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={today}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        className="w-full py-3 px-6 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-all"
      >
        Simular a partir de hoje
      </button>
    </form>
  );
}