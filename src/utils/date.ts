import moment from 'moment';

export const formatDate = (date: Date, format: string) => {
  return moment(date).format(format);
};

export const calculateDaysBetween = (startDate: Date, endDate: Date) => {
  const start = moment(startDate);
  const end = moment(endDate);
  return end.diff(start, 'days');
};