import { useMemo } from 'react';
import { useFinanceContext } from '../../context/FinanceContext';
import useCurrency from '../../hooks/useCurrency';
import SpendingByCategory from '../../components/Charts/SpendingByCategory';
import '../../components/Charts/Charts.css';
import './Dashboard.css';

const Dashboard = () => {
  const { transactions, ratesLoading, ratesError, selectedCurrency } = useFinanceContext();
  const currency = useCurrency();

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0),
    [transactions]
  );

  const totalExpenses = useMemo(
    () => transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0),
    [transactions]
  );

  const netBalance = totalIncome - totalExpenses;

  const topCategory = useMemo(() => {
    const categories = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount);
        return acc;
      }, {});
    const sorted = Object.entries(categories).sort((a, b) => b[1] - a[1]);
    return sorted.length > 0 ? sorted[0][0] : 'N/A';
  }, [transactions]);

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Dashboard</h1>
        <div className="api-status">
          {ratesLoading && <span className="status loading">Fetching exchange rates...</span>}
          {ratesError && <span className="status error">{ratesError}</span>}
          {!ratesLoading && !ratesError && (
            <span className="status success">
              Exchange rates loaded (showing in {selectedCurrency})
            </span>
          )}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card income-card">
          <span className="stat-label">Total Income</span>
          <span className="stat-value">{currency.format(totalIncome)}</span>
        </div>
        <div className="stat-card expense-card">
          <span className="stat-label">Total Expenses</span>
          <span className="stat-value">{currency.format(totalExpenses)}</span>
        </div>
        <div className="stat-card balance-card">
          <span className="stat-label">Net Balance</span>
          <span className="stat-value">{currency.format(netBalance)}</span>
        </div>
        <div className="stat-card category-card">
          <span className="stat-label">Top Spending Category</span>
          <span className="stat-value category-name">{topCategory}</span>
        </div>
      </div>

      <SpendingByCategory transactions={transactions} />

      {transactions.length === 0 && (
        <div className="empty-state">
          No transactions yet. Add your first transaction to get started!
        </div>
      )}
    </div>
  );
};

export default Dashboard;
