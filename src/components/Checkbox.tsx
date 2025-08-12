import React from 'react';

interface CheckboxProps {
  name: string;
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ name, label, checked, onChange }) => (
  <div className="mb-4 flex items-center">
    <input
      type="checkbox"
      id={name}
      name={name}
      checked={checked}
      onChange={onChange}
      className="h-4 w-4 text-blue-600 focus:ring focus:ring-blue-500 focus:ring-opacity-50 border-gray-300 rounded"
    />
    <label htmlFor={name} className="ml-2 block text-gray-700">
      {label}
    </label>
  </div>
);

export default Checkbox;