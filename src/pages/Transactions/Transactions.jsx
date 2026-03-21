import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import useTransactions from '../../hooks/useTransactions';
import useDebounce from '../../hooks/useDebounce';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import './Transactions.css';

const Transactions = () => {
  const navigate = useNavigate();
  const { deleteTransaction, getFilteredTransactions, getSortedTransactions } =
    useTransactions();

  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [filters, setFilters] = useState({
    category: '',
    type: '',
    dateFrom: '',
    dateTo: '',
  });

  const debouncedSearch = useDebounce(search);

  const filtered = getFilteredTransactions({
    search: debouncedSearch,
    ...filters,
  });
  const sorted = getSortedTransactions(filtered, sortBy);

  const handleDelete = (id) => {
    deleteTransaction(id);
    toast.success('Transaction deleted');
  };

  const handleEdit = (transaction) => {
    navigate('/transactions/new', { state: { editTransaction: transaction } });
  };

  return (
    <div className="transactions-page">
      <div className="page-header">
        <h1>Transactions ({sorted.length})</h1>
        <button className="add-btn" onClick={() => navigate('/transactions/new')}>
          + Add Transaction
        </button>
      </div>

      <div className="transactions-toolbar">
        <SearchBar value={search} onChange={setSearch} />
        <div className="toolbar-row">
          <Filters filters={filters} onFilterChange={setFilters} />
          <div className="sort-control">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date">Date</option>
              <option value="amount">Amount</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>
      </div>

      <div className="transactions-list">
        {sorted.length === 0 ? (
          <div className="empty-state">No transactions found.</div>
        ) : (
          <AnimatePresence>
            {sorted.map((t) => (
              <TransactionCard
                key={t.id}
                transaction={t}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default Transactions;
