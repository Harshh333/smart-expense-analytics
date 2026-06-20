import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../utils/formatters';
import './CategoryBreakdownChart.css';

const COLOR_VARS = [
  'var(--cat-1)', 'var(--cat-2)', 'var(--cat-3)', 'var(--cat-4)',
  'var(--cat-5)', 'var(--cat-6)', 'var(--cat-7)', 'var(--cat-8)',
  'var(--cat-9)', 'var(--cat-10)', 'var(--cat-11)', 'var(--cat-12)',
  'var(--cat-13)', 'var(--cat-14)', 'var(--cat-15)', 'var(--cat-16)',
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <strong>{item.category}</strong>
      <span className="mono">{formatCurrency(item.total)}</span>
      <span className="chart-tooltip-sub">{item.count} entries</span>
    </div>
  );
};

const CategoryBreakdownChart = ({ data }) => {
  const chartData = useMemo(
    () => (data || []).map((d, i) => ({ ...d, fill: COLOR_VARS[i % COLOR_VARS.length] })),
    [data]
  );

  const total = useMemo(() => chartData.reduce((sum, d) => sum + d.total, 0), [chartData]);

  if (!chartData.length) {
    return <div className="chart-empty">No expense data yet to break down by category.</div>;
  }

  return (
    <div className="category-chart-layout">
      <div className="category-chart-pie">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="total"
              nameKey="category"
              innerRadius={62}
              outerRadius={92}
              paddingAngle={2}
              stroke="none"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="category-chart-center">
          <span className="category-chart-center-label">Total</span>
          <span className="category-chart-center-value mono">{formatCurrency(total)}</span>
        </div>
      </div>

      <ul className="category-chart-legend">
        {chartData.slice(0, 8).map((entry) => {
          const pct = total > 0 ? ((entry.total / total) * 100).toFixed(0) : 0;
          return (
            <li key={entry.category}>
              <span className="legend-dot" style={{ background: entry.fill }} />
              <span className="legend-name">{entry.category}</span>
              <span className="legend-pct mono">{pct}%</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CategoryBreakdownChart;
