import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClass = classNames(
    'p-4 rounded-md shadow-lg text-white',
    {
      'bg-green-500': type === 'success',
      'bg-red-500': type === 'error',
      'bg-yellow-500': type === 'warning',
      'bg-blue-500': type === 'info',
    }
  );

  return (
    <div className={alertClass} role="alert" aria-live="assertive">
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="ml-4">
          Close
        </button>
      )}
    </div>
  );
};

export default Alert;
