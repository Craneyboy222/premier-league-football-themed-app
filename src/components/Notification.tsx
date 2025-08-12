import React from 'react';

interface NotificationProps {
  title: string;
  description: string;
  onDismiss: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, description, onDismiss }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 max-w-sm w-full">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className="text-lg font-bold">{title}</h4>
          <p>{description}</p>
        </div>
        <button onClick={onDismiss} aria-label="Dismiss notification">
          &times;
        </button>
      </div>
    </div>
  );
};

export default Notification;
