import React from 'react';

interface RadioProps {
  name: string;
  label: string;
  options: { value: string; label: string }[];
  selectedValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Radio: React.FC<RadioProps> = ({ name, label, options, selectedValue, onChange }) => (
  <fieldset className="mb-4">
    <legend className="block text-gray-700">{label}</legend>
    {options.map((option) => (
      <div key={option.value} className="flex items-center mt-2">
        <input
          type="radio"
          id={`${name}-${option.value}`}
          name={name}
          value={option.value}
          checked={selectedValue === option.value}
          onChange={onChange}
          className="h-4 w-4 text-blue-600 focus:ring focus:ring-blue-500 focus:ring-opacity-50 border-gray-300"
        />
        <label htmlFor={`${name}-${option.value}`} className="ml-2 block text-gray-700">
          {option.label}
        </label>
      </div>
    ))}
  </fieldset>
);

export default Radio;