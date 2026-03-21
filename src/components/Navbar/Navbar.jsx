import { NavLink } from 'react-router-dom';
import { useFinanceContext } from '../../context/FinanceContext';
import { FiHome, FiList, FiPlusCircle, FiDollarSign, FiBarChart2 } from 'react-icons/fi';
import './Navbar.css';

const CURRENCIES = [
  { code: 'INR', label: 'INR (₹)' },
  { code: 'USD', label: 'USD ($)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'JPY', label: 'JPY (¥)' },
  { code: 'AUD', label: 'AUD (A$)' },
  { code: 'CAD', label: 'CAD (C$)' },
];

const Navbar = () => {
  const { selectedCurrency, setSelectedCurrency, ratesLoading } = useFinanceContext();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <FiDollarSign className="brand-icon" />
        FinanceTracker
      </div>
      <div className="navbar-links">
        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          <FiHome /> Dashboard
        </NavLink>
        <NavLink to="/transactions" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          <FiList /> Transactions
        </NavLink>
        <NavLink to="/transactions/new" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          <FiPlusCircle /> Add
        </NavLink>
        <NavLink to="/budget" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          <FiDollarSign /> Budget
        </NavLink>
        <NavLink to="/analytics" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          <FiBarChart2 /> Analytics
        </NavLink>
      </div>
      <div className="currency-picker">
        <select
          value={selectedCurrency}
          onChange={(e) => setSelectedCurrency(e.target.value)}
          disabled={ratesLoading}
        >
          {CURRENCIES.map((c) => (
            <option key={c.code} value={c.code}>{c.label}</option>
          ))}
        </select>
        {ratesLoading && <span className="loading-dot">Loading...</span>}
      </div>
    </nav>
  );
};

export default Navbar;
