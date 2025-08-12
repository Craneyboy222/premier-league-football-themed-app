import React from 'react';

interface SortProps {
  criteria: Array<{ label: string; value: string }>;
  onSort: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ criteria, onSort }) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onSort(event.target.value);
  };

  return (
    <select
      className="border p-2 rounded"
      onChange={handleChange}
      aria-label="Sort Options"
    >
      {criteria.map((criterion) => (
        <option key={criterion.value} value={criterion.value}>
          {criterion.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;
