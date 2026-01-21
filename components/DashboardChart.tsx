
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { CalorieEntry, ChartDataPoint } from '../types';

interface DashboardChartProps {
  entries: CalorieEntry[];
  goal: number;
}

const DashboardChart: React.FC<DashboardChartProps> = ({ entries, goal }) => {
  const chartData: ChartDataPoint[] = entries
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(entry => ({
      date: entry.date,
      net: entry.net,
      goal: goal
    }));

  if (entries.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 h-64 flex items-center justify-center text-gray-500 italic">
        Adicione dados para visualizar o gráfico.
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Diferença Calórica (Gasto - Consumo)</h2>
        <p className="text-sm text-gray-500">Saldo positivo indica déficit calórico</p>
      </div>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              tickFormatter={(val) => new Date(val).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              label={{ value: 'Calorias (kcal)', angle: -90, position: 'insideLeft', offset: 0, fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend verticalAlign="top" height={36}/>
            <Line
              name="Saldo (Gasto - Consumo)"
              type="monotone"
              dataKey="net"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 4, fill: '#3b82f6' }}
              activeDot={{ r: 6 }}
            />
            <ReferenceLine 
              y={goal} 
              label={{ position: 'right', value: 'Meta', fill: '#ef4444', fontSize: 12 }} 
              stroke="#ef4444" 
              strokeDasharray="5 5"
              strokeWidth={2}
            />
            <Line
              name="Linha da Meta"
              type="monotone"
              dataKey="goal"
              stroke="#ef4444"
              strokeDasharray="5 5"
              strokeWidth={2}
              dot={false}
              activeDot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardChart;
