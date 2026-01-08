'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function OrangeCapChart() {
  // Placeholder data - will be replaced with actual data from API
  const data = [
    { name: 'Player 1', runs: 650 },
    { name: 'Player 2', runs: 580 },
    { name: 'Player 3', runs: 520 },
    { name: 'Player 4', runs: 480 },
    { name: 'Player 5', runs: 450 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="runs" fill="#FF6B35" name="Runs" />
      </BarChart>
    </ResponsiveContainer>
  );
}
