import './Filters.css';

const CATEGORIES = [
  'Food', 'Travel', 'Rent', 'Shopping',
  'Entertainment', 'Health', 'Utilities', 'Subscriptions',
];

const Filters = ({ filters, onFilterChange }) => {
  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="filters">
      <select
        value={filters.category}
        onChange={(e) => handleChange('category', e.target.value)}
      >
        <option value="">All Categories</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <select
        value={filters.type}
        onChange={(e) => handleChange('type', e.target.value)}
      >
        <option value="">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="date"
        value={filters.dateFrom}
        onChange={(e) => handleChange('dateFrom', e.target.value)}
      />

      <input
        type="date"
        value={filters.dateTo}
        onChange={(e) => handleChange('dateTo', e.target.value)}
      />
    </div>
  );
};

export default Filters;
