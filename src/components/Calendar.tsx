import React, { useState } from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const Calendar: React.FC = () => {
  const [date, setDate] = useState<Date | Date[]>(new Date());

  return (
    <div aria-label="Calendar component">
      <ReactCalendar onChange={setDate} value={date} />
    </div>
  );
};

export default Calendar;
