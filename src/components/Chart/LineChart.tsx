import React from 'react';
import { Line } from 'react-chartjs-2';

interface LineChartProps {
  data: number[];
  labels: string[];
  title: string;
}

const LineChart: React.FC<LineChartProps> = ({ data, labels, title }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data,
        fill: false,
        backgroundColor: 'rgba(75,192,192,0.4)',
        borderColor: 'rgba(75,192,192,1)',
      },
    ],
  };
  return <Line data={chartData} />;
};

export default LineChart;
