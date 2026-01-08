'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function PurpleCapChart() {
  // Placeholder data - will be replaced with actual data from API
  const data = [
    { name: 'Bowler 1', wickets: 24 },
    { name: 'Bowler 2', wickets: 22 },
    { name: 'Bowler 3', wickets: 20 },
    { name: 'Bowler 4', wickets: 18 },
    { name: 'Bowler 5', wickets: 16 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="wickets" fill="#9D4EDD" name="Wickets" />
      </BarChart>
    </ResponsiveContainer>
  );
}
