import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { formatCurrency } from '../utils/formatters';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <strong>{item.day}</strong>
      <span className="mono">{formatCurrency(item.total)}</span>
      <span className="chart-tooltip-sub">{item.count} entries</span>
    </div>
  );
};

const DayOfWeekChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="chart-empty">No data yet.</div>;
  }

  const maxTotal = Math.max(...data.map((d) => d.total), 1);

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <XAxis
          dataKey="day"
          tick={{ fill: 'var(--color-text-muted)', fontSize: 11.5 }}
          axisLine={{ stroke: 'var(--color-border)' }}
          tickLine={false}
        />
        <YAxis hide />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--color-surface-raised)' }} />
        <Bar dataKey="total" radius={[4, 4, 0, 0]} maxBarSize={36}>
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={entry.total === maxTotal ? 'var(--color-gold)' : 'var(--color-border)'}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default DayOfWeekChart;
