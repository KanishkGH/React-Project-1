import useCurrency from '../../hooks/useCurrency';
import './BudgetCard.css';

const BudgetCard = ({ monthlyBudget, monthlyExpenses, remainingBudget, percentageUsed }) => {
  const currency = useCurrency();

  const getBarColor = () => {
    if (percentageUsed >= 100) return '#ef4444';
    if (percentageUsed >= 75) return '#f59e0b';
    return '#22c55e';
  };

  return (
    <div className="budget-card">
      <h3>Monthly Budget Overview</h3>
      <div className="budget-stats">
        <div className="budget-stat">
          <span className="label">Budget</span>
          <span className="value">{currency.format(monthlyBudget)}</span>
        </div>
        <div className="budget-stat">
          <span className="label">Spent</span>
          <span className="value spent">{currency.format(monthlyExpenses)}</span>
        </div>
        <div className="budget-stat">
          <span className="label">Remaining</span>
          <span className={`value ${remainingBudget < 0 ? 'over' : 'remaining'}`}>
            {remainingBudget < 0 ? '- ' : ''}{currency.format(Math.abs(remainingBudget))}
            {remainingBudget < 0 && ' over'}
          </span>
        </div>
      </div>
      <div className="budget-bar-container">
        <div
          className="budget-bar"
          style={{
            width: `${Math.min(percentageUsed, 100)}%`,
            background: getBarColor(),
          }}
        />
      </div>
      <div className="budget-percentage">{percentageUsed}% used</div>
    </div>
  );
};

export default BudgetCard;
