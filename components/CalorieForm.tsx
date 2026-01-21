
import React, { useState } from 'react';
import { CalorieEntry } from '../types';

interface CalorieFormProps {
  onAddEntry: (entry: Omit<CalorieEntry, 'id' | 'net'>) => void;
}

const CalorieForm: React.FC<CalorieFormProps> = ({ onAddEntry }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [consumed, setConsumed] = useState<string>('');
  const [burned, setBurned] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !consumed || !burned) return;

    onAddEntry({
      date,
      consumed: parseFloat(consumed),
      burned: parseFloat(burned),
    });

    setConsumed('');
    setBurned('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Novo Registro</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Calorias Consumidas (Ingestão)</label>
          <input
            type="number"
            value={consumed}
            onChange={(e) => setConsumed(e.target.value)}
            placeholder="Ex: 2000"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Calorias Gastas (Exercício)</label>
          <input
            type="number"
            value={burned}
            onChange={(e) => setBurned(e.target.value)}
            placeholder="Ex: 2500"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-4 w-full md:w-auto px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
      >
        Adicionar Registro
      </button>
    </form>
  );
};

export default CalorieForm;
