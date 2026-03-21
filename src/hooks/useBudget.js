import { useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { format } from 'date-fns';

const useBudget = () => {
  const { transactions, budget, setMonthlyBudget } = useFinanceContext();

  const currentMonth = format(new Date(), 'yyyy-MM');

  const monthlyExpenses = useMemo(() => {
    return transactions
      .filter(
        (t) =>
          t.type === 'expense' &&
          format(new Date(t.date), 'yyyy-MM') === currentMonth
      )
      .reduce((sum, t) => sum + Number(t.amount), 0);
  }, [transactions, currentMonth]);

  const remainingBudget = budget.monthlyBudget - monthlyExpenses;
  const percentageUsed =
    budget.monthlyBudget > 0
      ? Math.round((monthlyExpenses / budget.monthlyBudget) * 100)
      : 0;

  return {
    monthlyBudget: budget.monthlyBudget,
    setMonthlyBudget,
    monthlyExpenses,
    remainingBudget,
    percentageUsed,
  };
};

export default useBudget;
