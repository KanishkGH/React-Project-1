import { useMemo } from 'react';
import { useFinanceContext } from '../../context/FinanceContext';
import useCurrency from '../../hooks/useCurrency';
import SpendingByCategory from '../../components/Charts/SpendingByCategory';
import MonthlyTrend from '../../components/Charts/MonthlyTrend';
import IncomeVsExpense from '../../components/Charts/IncomeVsExpense';
import '../../components/Charts/Charts.css';
import './Analytics.css';

const Analytics = () => {
  const { transactions } = useFinanceContext();
  const currency = useCurrency();

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0),
    [transactions]
  );

  const totalExpenses = useMemo(
    () => transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0),
    [transactions]
  );

  const recurringExpenses = useMemo(
    () => transactions.filter((t) => t.type === 'expense' && t.recurring),
    [transactions]
  );

  const recurringTotal = recurringExpenses.reduce((sum, t) => sum + Number(t.amount), 0);

  return (
    <div className="analytics-page">
      <h1>Analytics</h1>

      {transactions.length === 0 ? (
        <div className="empty-state">
          Add some transactions to see your analytics here.
        </div>
      ) : (
        <>
          <div className="analytics-summary">
            <div className="summary-card">
              <span className="summary-label">Total Income</span>
              <span className="summary-value income">{currency.format(totalIncome)}</span>
            </div>
            <div className="summary-card">
              <span className="summary-label">Total Expenses</span>
              <span className="summary-value expense">{currency.format(totalExpenses)}</span>
            </div>
            <div className="summary-card">
              <span className="summary-label">Net Balance</span>
              <span className="summary-value">{currency.format(totalIncome - totalExpenses)}</span>
            </div>
            <div className="summary-card">
              <span className="summary-label">Recurring Expenses</span>
              <span className="summary-value recurring">{currency.format(recurringTotal)}</span>
              <span className="summary-sub">{recurringExpenses.length} items</span>
            </div>
          </div>

          <div className="charts-grid">
            <SpendingByCategory transactions={transactions} />
            <MonthlyTrend transactions={transactions} />
            <IncomeVsExpense transactions={transactions} />
          </div>
        </>
      )}
    </div>
  );
};

export default Analytics;
