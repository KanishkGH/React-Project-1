import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { useFinanceContext } from '../../context/FinanceContext';
import './AddTransaction.css';

const CATEGORIES = [
  'Food', 'Travel', 'Rent', 'Shopping',
  'Entertainment', 'Health', 'Utilities', 'Subscriptions',
];

const schema = yup.object({
  title: yup.string().required('Title is required'),
  amount: yup
    .number()
    .typeError('Amount must be a number')
    .positive('Amount must be positive')
    .required('Amount is required'),
  category: yup.string().required('Category is required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
});

const AddTransaction = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addTransaction, updateTransaction } = useFinanceContext();

  const editTransaction = location.state?.editTransaction || null;
  const isEditing = !!editTransaction;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: editTransaction || {
      title: '',
      amount: '',
      category: '',
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      notes: '',
      recurring: false,
    },
  });

  useEffect(() => {
    if (editTransaction) {
      reset(editTransaction);
    }
  }, [editTransaction, reset]);

  const onSubmit = (data) => {
    if (isEditing) {
      updateTransaction(editTransaction.id, data);
      toast.success('Transaction updated!');
    } else {
      addTransaction(data);
      toast.success('Transaction added!');
    }
    navigate('/transactions');
  };

  return (
    <motion.div
      className="add-transaction-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1>{isEditing ? 'Edit Transaction' : 'Add Transaction'}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="transaction-form">
        <div className="form-row">
          <div className="form-group">
            <label>Title</label>
            <input type="text" {...register('title')} placeholder="e.g., Grocery shopping" />
            {errors.title && <span className="error">{errors.title.message}</span>}
          </div>

          <div className="form-group">
            <label>Amount (₹)</label>
            <input type="number" {...register('amount')} placeholder="e.g., 500" />
            {errors.amount && <span className="error">{errors.amount.message}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Category</label>
            <select {...register('category')}>
              <option value="">Select Category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <span className="error">{errors.category.message}</span>}
          </div>

          <div className="form-group">
            <label>Type</label>
            <select {...register('type')}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
            {errors.type && <span className="error">{errors.type.message}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input type="date" {...register('date')} />
          {errors.date && <span className="error">{errors.date.message}</span>}
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea {...register('notes')} placeholder="Optional notes..." rows={3} />
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input type="checkbox" {...register('recurring')} />
            Mark as recurring expense
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {isEditing ? 'Update' : 'Add'} Transaction
          </button>
          <button type="button" className="cancel-btn" onClick={() => navigate('/transactions')}>
            Cancel
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default AddTransaction;
