
import React from 'react';

type ButtonProps = {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
};

const Button: React.FC<ButtonProps> = ({ onClick, children, disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded ${disabled ? 'bg-gray-300' : 'bg-blue-500 hover:bg-blue-700'} text-white`}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
