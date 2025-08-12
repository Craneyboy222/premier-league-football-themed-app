import React from 'react';

interface FilterProps {
  options: Array<{ label: string; value: string }>;
  onFilter: (value: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilter }) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onFilter(event.target.value);
  };

  return (
    <select
      className="border p-2 rounded"
      onChange={handleChange}
      aria-label="Filter Options"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Filter;
