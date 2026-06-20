import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import CategoryBreakdownChart from '../components/CategoryBreakdownChart';
import MonthlyTrendChart from '../components/MonthlyTrendChart';
import DayOfWeekChart from '../components/DayOfWeekChart';
import Spinner from '../components/Spinner';
import {
  fetchSummary,
  fetchByCategory,
  fetchMonthlyTrend,
  fetchByDayOfWeek,
  fetchTopExpenses,
} from '../services/analyticsService';
import { formatCurrency, formatDate } from '../utils/formatters';
import { useAppContext } from '../context/AppContext';
import './Dashboard.css';

const Dashboard = () => {
  const { refreshKey } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [summary, setSummary] = useState(null);
  const [byCategory, setByCategory] = useState([]);
  const [monthlyTrend, setMonthlyTrend] = useState([]);
  const [byDayOfWeek, setByDayOfWeek] = useState([]);
  const [topExpenses, setTopExpenses] = useState([]);

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError('');
      try {
        const [summaryData, categoryData, trendData, dayData, topData] = await Promise.all([
          fetchSummary(),
          fetchByCategory(),
          fetchMonthlyTrend(6),
          fetchByDayOfWeek(),
          fetchTopExpenses(5),
        ]);
        setSummary(summaryData);
        setByCategory(categoryData);
        setMonthlyTrend(trendData);
        setByDayOfWeek(dayData);
        setTopExpenses(topData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, [refreshKey]);

  if (loading) return <Spinner label="Crunching the numbers…" />;

  if (error) {
    return (
      <div className="dashboard-error">
        <p>Couldn't load dashboard data: {error}</p>
        <p className="dashboard-error-hint">
          Make sure the backend server is running and the database is reachable.
        </p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">A clear view of where your money goes.</p>
        </div>
        <Link to="/add" className="btn-primary">
          + New Entry
        </Link>
      </header>

      <div className="stat-grid">
        <StatCard label="Total Spent" value={formatCurrency(summary?.totalSpent)} />
        <StatCard
          label="This Month"
          value={formatCurrency(summary?.thisMonth?.total)}
          trend={summary?.percentChangeFromLastMonth}
        />
        <StatCard label="Total Entries" value={summary?.totalCount ?? 0} />
        <StatCard label="Average Expense" value={formatCurrency(summary?.averageExpense)} />
      </div>

      <div className="bento-grid">
        <section className="card card-span-2">
          <h2>Monthly Trend</h2>
          <p className="card-subtitle">Last 6 months of spending</p>
          <MonthlyTrendChart data={monthlyTrend} />
        </section>

        <section className="card">
          <h2>By Category</h2>
          <p className="card-subtitle">Where it's all going</p>
          <CategoryBreakdownChart data={byCategory} />
        </section>

        <section className="card">
          <h2>By Day of Week</h2>
          <p className="card-subtitle">Spending patterns across the week</p>
          <DayOfWeekChart data={byDayOfWeek} />
        </section>

        <section className="card">
          <h2>Biggest Expenses</h2>
          <p className="card-subtitle">Your top 5 single transactions</p>
          {topExpenses.length === 0 ? (
            <div className="chart-empty">No entries yet.</div>
          ) : (
            <ul className="top-expense-list">
              {topExpenses.map((exp) => (
                <li key={exp._id}>
                  <div>
                    <span className="top-expense-title">{exp.title}</span>
                    <span className="top-expense-meta">
                      {exp.category} · {formatDate(exp.date)}
                    </span>
                  </div>
                  <span className="mono top-expense-amount">{formatCurrency(exp.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
