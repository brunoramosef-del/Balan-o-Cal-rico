
import React, { useState, useEffect } from 'react';
import CalorieForm from './components/CalorieForm';
import DashboardChart from './components/DashboardChart';
import { CalorieEntry } from './types';
import { Activity, Target, Trash2, Calendar, TrendingUp, Info } from 'lucide-react';

const App: React.FC = () => {
  const [entries, setEntries] = useState<CalorieEntry[]>(() => {
    const saved = localStorage.getItem('calorie_entries');
    return saved ? JSON.parse(saved) : [];
  });
  const [goal, setGoal] = useState<number>(() => {
    const saved = localStorage.getItem('calorie_goal');
    return saved ? parseInt(saved, 10) : 500;
  });

  useEffect(() => {
    localStorage.setItem('calorie_entries', JSON.stringify(entries));
    localStorage.setItem('calorie_goal', goal.toString());
  }, [entries, goal]);

  const handleAddEntry = (data: Omit<CalorieEntry, 'id' | 'net'>) => {
    const newEntry: CalorieEntry = {
      ...data,
      id: crypto.randomUUID(),
      net: data.burned - data.consumed,
    };
    setEntries(prev => [...prev, newEntry]);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  const weeklyGoal = goal * 7;

  const totalWeeklyNet = entries.reduce((acc, curr) => {
    const entryDate = new Date(curr.date);
    const today = new Date();
    // Normalize dates to compare only the calendar days
    const diffTime = Math.abs(today.setHours(0,0,0,0) - entryDate.setHours(0,0,0,0));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 ? acc + curr.net : acc;
  }, 0);

  const progressPercent = Math.min(Math.round((totalWeeklyNet / weeklyGoal) * 100), 100);

  return (
    <div className="min-h-screen bg-gray-50 pb-12 font-sans">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Activity className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-gray-800">Balanço Calórico</h1>
          </div>
          <div className="hidden md:flex items-center gap-2 text-gray-500 text-sm italic">
            <Info className="w-4 h-4" />
            <span>Saldo = Calorias Gastas - Calorias Consumidas</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 pt-8">
        {/* Row de Resumo e Metas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* Card de Progresso Semanal Realizado */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6">
            <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-100 shrink-0">
              <Calendar className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-1">Saldo Semanal Realizado</p>
              <div className="flex items-baseline gap-2">
                <span className={`text-3xl font-black ${totalWeeklyNet >= weeklyGoal ? 'text-green-600' : 'text-blue-600'}`}>
                  {totalWeeklyNet.toLocaleString()}
                </span>
                <span className="text-sm font-medium text-gray-400 uppercase">kcal</span>
              </div>
              <div className="mt-3">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Progresso da Meta</span>
                  <span className="text-[10px] font-bold text-blue-600">{progressPercent}%</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ease-out ${totalWeeklyNet >= weeklyGoal ? 'bg-green-500' : 'bg-blue-500'}`}
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* NOVO Card Unificado de Metas (Diária + Semanal) */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6">
            <div className="bg-indigo-600 p-4 rounded-2xl text-white shadow-lg shadow-indigo-100 shrink-0">
              <Target className="w-8 h-8" />
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4 divide-x divide-gray-100">
              <div className="pr-2">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">Meta Diária</p>
                <div className="flex items-center gap-2">
                  <input 
                    type="number" 
                    value={goal}
                    onChange={(e) => setGoal(parseInt(e.target.value) || 0)}
                    className="w-20 text-2xl font-black text-indigo-700 bg-indigo-50/50 rounded-lg px-2 py-1 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    title="Clique para editar sua meta diária"
                  />
                  <span className="text-xs font-bold text-gray-400 uppercase">kcal</span>
                </div>
              </div>
              <div className="pl-6">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-2">Meta Semanal</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-indigo-700">
                    {weeklyGoal.toLocaleString()}
                  </span>
                  <span className="text-xs font-bold text-gray-400 uppercase">kcal</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1 italic font-medium">(7x a meta diária)</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            <CalorieForm onAddEntry={handleAddEntry} />
            <DashboardChart entries={entries} goal={goal} />
          </div>

          <div className="xl:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full max-h-[700px] flex flex-col">
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center justify-between">
                Histórico
                <span className="text-[10px] bg-blue-50 text-blue-600 font-bold px-2 py-1 rounded-full uppercase tracking-wider">{entries.length} registros</span>
              </h2>
              <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                {entries.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="bg-gray-50 p-4 rounded-full mb-3">
                      <TrendingUp className="w-8 h-8 text-gray-300" />
                    </div>
                    <p className="text-sm text-gray-400 italic">Nenhum registro encontrado.<br/>Comece agora mesmo!</p>
                  </div>
                ) : (
                  entries
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .map(entry => (
                      <div key={entry.id} className="p-3 border border-gray-50 rounded-xl hover:border-blue-100 hover:bg-blue-50/30 transition-all group">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md">
                            {new Date(entry.date).toLocaleDateString('pt-BR')}
                          </span>
                          <button 
                            onClick={() => handleDeleteEntry(entry.id)}
                            className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                            title="Remover registro"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="flex flex-col">
                            <span className="text-gray-400 uppercase font-bold text-[9px] mb-0.5">Gasto</span>
                            <span className="font-bold text-orange-600">+{entry.burned}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-gray-400 uppercase font-bold text-[9px] mb-0.5">Consumo</span>
                            <span className="font-bold text-red-500">-{entry.consumed}</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-gray-400 uppercase font-bold text-[9px] mb-0.5">Saldo</span>
                            <span className={`font-black ${entry.net >= goal ? 'text-green-600' : 'text-blue-600'}`}>
                              {entry.net}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
