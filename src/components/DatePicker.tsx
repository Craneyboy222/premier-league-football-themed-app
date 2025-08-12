import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type DatePickerProps = {
  selectedDate: Date | null;
  onChange: (date: Date | null) => void;
};

const CustomDatePicker: React.FC<DatePickerProps> = ({ selectedDate, onChange }) => {
  return (
    <div aria-label="Date picker">
      <DatePicker selected={selectedDate} onChange={onChange} className="border p-2 rounded" />
    </div>
  );
};

export default CustomDatePicker;
