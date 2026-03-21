import { FiEdit2, FiTrash2, FiRepeat } from 'react-icons/fi';
import { format } from 'date-fns';
import useCurrency from '../../hooks/useCurrency';
import { motion } from 'framer-motion';
import './TransactionCard.css';

const TransactionCard = ({ transaction, onEdit, onDelete }) => {
  const { title, amount, category, type, date, notes, recurring } = transaction;
  const currency = useCurrency();

  return (
    <motion.div
      className={`transaction-card ${type}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      layout
    >
      <div className="transaction-left">
        <div className="transaction-title">
          {title}
          {recurring && (
            <span className="recurring-badge">
              <FiRepeat /> Recurring
            </span>
          )}
        </div>
        <div className="transaction-meta">
          <span className="transaction-category">{category}</span>
          <span className="transaction-date">
            {format(new Date(date), 'dd MMM yyyy')}
          </span>
        </div>
        {notes && <div className="transaction-notes">{notes}</div>}
      </div>

      <div className="transaction-right">
        <span className={`transaction-amount ${type}`}>
          {type === 'income' ? '+' : '-'} {currency.format(amount)}
        </span>
        <div className="transaction-actions">
          <button onClick={() => onEdit(transaction)} title="Edit">
            <FiEdit2 />
          </button>
          <button onClick={() => onDelete(transaction.id)} title="Delete">
            <FiTrash2 />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default TransactionCard;
