import { useState } from 'react';
import { toast } from 'react-toastify';
import useBudget from '../../hooks/useBudget';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import './Budget.css';

const Budget = () => {
  const { monthlyBudget, setMonthlyBudget, monthlyExpenses, remainingBudget, percentageUsed } =
    useBudget();

  const [inputValue, setInputValue] = useState(monthlyBudget || '');

  const handleSetBudget = (e) => {
    e.preventDefault();
    const amount = Number(inputValue);
    if (amount <= 0) {
      toast.error('Please enter a valid budget amount');
      return;
    }
    setMonthlyBudget(amount);
    toast.success('Monthly budget updated!');
  };

  return (
    <div className="budget-page">
      <h1>Budget Tracking</h1>

      <form className="budget-form" onSubmit={handleSetBudget}>
        <label>Set Monthly Budget (₹)</label>
        <div className="budget-input-row">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g., 50000"
          />
          <button type="submit">Set Budget</button>
        </div>
      </form>

      {monthlyBudget > 0 ? (
        <BudgetCard
          monthlyBudget={monthlyBudget}
          monthlyExpenses={monthlyExpenses}
          remainingBudget={remainingBudget}
          percentageUsed={percentageUsed}
        />
      ) : (
        <div className="empty-state">Set a monthly budget to start tracking your spending.</div>
      )}

      {percentageUsed >= 90 && monthlyBudget > 0 && (
        <div className="budget-warning">
          Warning: You have used {percentageUsed}% of your budget!
        </div>
      )}
    </div>
  );
};

export default Budget;
