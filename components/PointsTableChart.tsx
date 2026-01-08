'use client';

import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';

export default function PointsTableChart() {
  // Placeholder data - will be replaced with actual data from API
  const data = [
    { name: 'Team 1', points: 18 },
    { name: 'Team 2', points: 16 },
    { name: 'Team 3', points: 14 },
    { name: 'Team 4', points: 12 },
    { name: 'Team 5', points: 10 },
  ];

  const COLORS = ['#FF6B35', '#9D4EDD', '#4F46E5', '#059669', '#DC2626'];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={(entry) => `${entry.name}: ${entry.points}`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="points"
        >
          {data.map((_entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
