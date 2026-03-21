import { useFinanceContext } from '../context/FinanceContext';

const useTransactions = () => {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } =
    useFinanceContext();

  const getFilteredTransactions = ({ search = '', category = '', type = '', dateFrom = '', dateTo = '' }) => {
    let filtered = [...transactions];

    if (search) {
      const query = search.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          (t.notes && t.notes.toLowerCase().includes(query))
      );
    }

    if (category) {
      filtered = filtered.filter((t) => t.category === category);
    }

    if (type) {
      filtered = filtered.filter((t) => t.type === type);
    }

    if (dateFrom) {
      filtered = filtered.filter((t) => new Date(t.date) >= new Date(dateFrom));
    }

    if (dateTo) {
      filtered = filtered.filter((t) => new Date(t.date) <= new Date(dateTo));
    }

    return filtered;
  };

  const getSortedTransactions = (list, sortBy = 'date') => {
    const sorted = [...list];
    switch (sortBy) {
      case 'date':
        return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
      case 'amount':
        return sorted.sort((a, b) => b.amount - a.amount);
      case 'category':
        return sorted.sort((a, b) => a.category.localeCompare(b.category));
      default:
        return sorted;
    }
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    getFilteredTransactions,
    getSortedTransactions,
  };
};

export default useTransactions;
