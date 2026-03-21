import { useFinanceContext } from '../context/FinanceContext';
import { formatCurrency } from '../utils/currencyFormatter';

const useCurrency = () => {
  const { selectedCurrency, convertAmount, exchangeRates, ratesLoading } =
    useFinanceContext();

  const format = (amount) => {
    const converted = convertAmount(amount);
    return formatCurrency(converted, selectedCurrency);
  };

  return {
    format,
    selectedCurrency,
    convertAmount,
    exchangeRates,
    ratesLoading,
  };
};

export default useCurrency;
