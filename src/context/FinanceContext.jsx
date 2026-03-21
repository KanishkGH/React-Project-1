import { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { getExchangeRates } from '../services/api';

const FinanceContext = createContext();

export const useFinanceContext = () => useContext(FinanceContext);

// Seed data so the app is not empty on first load
const SEED_TRANSACTIONS = [
  { id: uuidv4(), title: 'Monthly Salary', amount: 50000, category: 'Utilities', type: 'income', date: '2026-03-01', notes: 'March salary credited', recurring: true },
  { id: uuidv4(), title: 'House Rent', amount: 12000, category: 'Rent', type: 'expense', date: '2026-03-02', notes: 'Monthly rent', recurring: true },
  { id: uuidv4(), title: 'Grocery Shopping', amount: 3500, category: 'Food', type: 'expense', date: '2026-03-05', notes: 'Weekly groceries', recurring: false },
  { id: uuidv4(), title: 'Netflix Subscription', amount: 649, category: 'Subscriptions', type: 'expense', date: '2026-03-01', notes: 'Monthly streaming', recurring: true },
  { id: uuidv4(), title: 'Gym Membership', amount: 1500, category: 'Health', type: 'expense', date: '2026-03-01', notes: 'Monthly gym', recurring: true },
  { id: uuidv4(), title: 'Bus Pass', amount: 800, category: 'Travel', type: 'expense', date: '2026-03-03', notes: 'Monthly bus pass', recurring: true },
  { id: uuidv4(), title: 'Movie Night', amount: 600, category: 'Entertainment', type: 'expense', date: '2026-03-08', notes: 'Movie tickets', recurring: false },
  { id: uuidv4(), title: 'New Shoes', amount: 2500, category: 'Shopping', type: 'expense', date: '2026-03-10', notes: 'Running shoes', recurring: false },
  { id: uuidv4(), title: 'Electricity Bill', amount: 1800, category: 'Utilities', type: 'expense', date: '2026-03-07', notes: 'March electricity', recurring: true },
  { id: uuidv4(), title: 'Freelance Project', amount: 15000, category: 'Utilities', type: 'income', date: '2026-03-12', notes: 'Website redesign project', recurring: false },
  { id: uuidv4(), title: 'Dinner Out', amount: 1200, category: 'Food', type: 'expense', date: '2026-03-14', notes: 'Restaurant dinner', recurring: false },
  { id: uuidv4(), title: 'Uber Rides', amount: 900, category: 'Travel', type: 'expense', date: '2026-03-15', notes: 'Weekend cab rides', recurring: false },
  { id: uuidv4(), title: 'Spotify', amount: 119, category: 'Subscriptions', type: 'expense', date: '2026-03-01', notes: 'Music streaming', recurring: true },
  { id: uuidv4(), title: 'Medicine', amount: 450, category: 'Health', type: 'expense', date: '2026-03-09', notes: 'Pharmacy', recurring: false },
  { id: uuidv4(), title: 'Online Course', amount: 500, category: 'Shopping', type: 'expense', date: '2026-03-11', notes: 'Udemy course', recurring: false },
  { id: uuidv4(), title: 'February Salary', amount: 50000, category: 'Utilities', type: 'income', date: '2026-02-01', notes: 'Feb salary credited', recurring: true },
  { id: uuidv4(), title: 'Feb Rent', amount: 12000, category: 'Rent', type: 'expense', date: '2026-02-02', notes: 'February rent', recurring: true },
  { id: uuidv4(), title: 'Feb Groceries', amount: 4200, category: 'Food', type: 'expense', date: '2026-02-06', notes: 'Monthly groceries', recurring: false },
  { id: uuidv4(), title: 'Valentine Dinner', amount: 2000, category: 'Entertainment', type: 'expense', date: '2026-02-14', notes: 'Special dinner', recurring: false },
  { id: uuidv4(), title: 'Internet Bill', amount: 999, category: 'Utilities', type: 'expense', date: '2026-02-05', notes: 'Monthly broadband', recurring: true },
];

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length > 0) return parsed;
    }
    return SEED_TRANSACTIONS;
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('monthlyBudget');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.monthlyBudget > 0) return parsed;
    }
    return { monthlyBudget: 50000 };
  });

  // Exchange rates fetched from API
  const [exchangeRates, setExchangeRates] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [ratesLoading, setRatesLoading] = useState(true);
  const [ratesError, setRatesError] = useState(null);

  // Fetch exchange rates from API on mount
  useEffect(() => {
    const fetchRates = async () => {
      setRatesLoading(true);
      setRatesError(null);
      try {
        const data = await getExchangeRates('INR');
        setExchangeRates(data.rates);
      } catch (error) {
        setRatesError('Failed to fetch exchange rates');
      } finally {
        setRatesLoading(false);
      }
    };
    fetchRates();
  }, []);

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save budget to localStorage
  useEffect(() => {
    localStorage.setItem('monthlyBudget', JSON.stringify(budget));
  }, [budget]);

  const addTransaction = (transaction) => {
    const newTransaction = { ...transaction, id: uuidv4() };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  const setMonthlyBudget = (amount) => {
    setBudget({ monthlyBudget: amount });
  };

  // Convert amount from INR to selected currency
  const convertAmount = (amount) => {
    if (selectedCurrency === 'INR' || !exchangeRates) return amount;
    return amount * exchangeRates[selectedCurrency];
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        budget,
        setMonthlyBudget,
        exchangeRates,
        selectedCurrency,
        setSelectedCurrency,
        ratesLoading,
        ratesError,
        convertAmount,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export default FinanceContext;
