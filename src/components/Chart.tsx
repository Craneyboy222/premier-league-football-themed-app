import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type ChartProps = {
  data: any;
  options?: any;
};

const Chart: React.FC<ChartProps> = ({ data, options }) => {
  return (
    <div role="img" aria-label="Data visualization chart">
      <Bar data={data} options={options} />
    </div>
  );
};

export default Chart;
