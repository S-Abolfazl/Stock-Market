import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
interface ChartProps {
  data: Array<{
    date: string;
    price: number;
  }>;
  color?: string;
  height?: number;
  showGrid?: boolean;
  showAxis?: boolean;
}
export const Chart = ({
  data,
  color = '#3b82f6',
  height = 300,
  showGrid = true,
  showAxis = true
}: ChartProps) => {
  const isPositive = data.length > 1 && data[data.length - 1].price >= data[0].price;
  const lineColor = isPositive ? '#10b981' : '#ef4444';
  return <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />}
        {showAxis && <XAxis dataKey="date" tick={{
        fontSize: 12
      }} />}
        {showAxis && <YAxis tick={{
        fontSize: 12
      }} />}
        <Tooltip contentStyle={{
        backgroundColor: '#fff',
        borderRadius: '0.375rem',
        border: 'none',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
      }} formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']} labelFormatter={label => `Date: ${label}`} />
        <Line type="monotone" dataKey="price" stroke={color || lineColor} strokeWidth={2} dot={false} activeDot={{
        r: 6,
        stroke: color || lineColor,
        strokeWidth: 2,
        fill: '#fff'
      }} />
      </LineChart>
    </ResponsiveContainer>;
};