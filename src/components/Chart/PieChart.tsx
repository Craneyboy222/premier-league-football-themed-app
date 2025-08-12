import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartOptions } from 'chart.js';
import 'chart.js/auto';
import { useTheme } from '@mui/material/styles';
import { CircularProgress } from '@mui/material';

interface PieChartProps {
  data: number[];
  labels: string[];
  loading: boolean;
  error: string | null;
}

const PieChart: React.FC<PieChartProps> = ({ data, labels, loading, error }) => {
  const theme = useTheme();

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          theme.palette.primary.main,
          theme.palette.secondary.main,
          theme.palette.error.main,
          theme.palette.warning.main,
          theme.palette.info.main
        ],
        hoverBackgroundColor: [
          theme.palette.primary.light,
          theme.palette.secondary.light,
          theme.palette.error.light,
          theme.palette.warning.light,
          theme.palette.info.light
        ]
      }
    ]
  };

  const options: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: theme.palette.text.primary
        }
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const value = context.raw || '';
            return `${label}: ${value}%`;
          }
        }
      }
    }
  };

  if (loading) return <CircularProgress />;
  if (error) return <div role="alert">Error: {error}</div>;

  return <Pie data={chartData} options={options} aria-label="Pie chart" />;
};

export default PieChart;
