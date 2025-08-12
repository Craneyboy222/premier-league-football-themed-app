import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  unit: string;
}

const Metric: React.FC<MetricProps> = ({ label, value, unit }) => {
  return (
    <div className="metric">
      <span className="metric-label">{label}</span>
      <span className="metric-value">{value}</span>
      <span className="metric-unit">{unit}</span>
    </div>
  );
};

export default Metric;
