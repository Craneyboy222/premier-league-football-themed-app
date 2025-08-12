import React, { useState } from 'react';
import TimePicker from 'react-time-picker';
import 'react-time-picker/dist/TimePicker.css';

const CustomTimePicker: React.FC = () => {
  const [time, setTime] = useState('10:00');

  return (
    <div aria-label="Time picker">
      <TimePicker onChange={setTime} value={time} className="border p-2 rounded" />
    </div>
  );
};

export default CustomTimePicker;
