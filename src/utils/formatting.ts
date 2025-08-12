export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

export const formatDate = (date: Date, locale: string = 'en-US') => {
  return new Intl.DateTimeFormat(locale).format(date);
};