import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

const MonthlyTrend = ({ transactions }) => {
  const monthlyData = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      const month = format(new Date(t.date), 'MMM yyyy');
      acc[month] = (acc[month] || 0) + Number(t.amount);
      return acc;
    }, {});

  const data = Object.entries(monthlyData)
    .map(([month, amount]) => ({ month, amount }))
    .reverse();

  if (data.length === 0) {
    return <div className="chart-empty">No trend data to display</div>;
  }

  return (
    <div className="chart-container">
      <h3>Monthly Spending Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
          <Line type="monotone" dataKey="amount" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MonthlyTrend;
