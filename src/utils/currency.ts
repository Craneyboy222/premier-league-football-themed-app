export const convertCurrency = (amount: number, rate: number) => {
  return amount * rate;
};

export const formatCurrency = (amount: number) => {
  return amount.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
  });
};