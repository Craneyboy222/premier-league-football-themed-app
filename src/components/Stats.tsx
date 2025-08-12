import React from 'react';

interface StatsProps {
  title: string;
  value: number | string;
  description: string;
}

const Stats: React.FC<StatsProps> = ({ title, value, description }) => {
  return (
    <div className="stats-card">
      <h3 className="stats-title">{title}</h3>
      <div className="stats-value">{value}</div>
      <p className="stats-description">{description}</p>
    </div>
  );
};

export default Stats;
