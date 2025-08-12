import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartOptions } from 'chart.js';
import 'chart.js/auto';
import { useTheme } from '@mui/material/styles';
import { CircularProgress } from '@mui/material';

interface AreaChartProps {
  data: { labels: string[]; datasets: { label: string; data: number[]; }[]; };
  loading: boolean;
  error: string | null;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, loading, error }) => {
  const theme = useTheme();

  const options: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: theme.palette.text.primary
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      }
    },
    scales: {
      x: {
        ticks: {
          color: theme.palette.text.primary
        }
      },
      y: {
        ticks: {
          color: theme.palette.text.primary
        },
        beginAtZero: true
      }
    },
    elements: {
      line: {
        tension: 0.4
      }
    }
  };

  if (loading) return <CircularProgress />;
  if (error) return <div role="alert">Error: {error}</div>;

  return <Line data={data} options={options} aria-label="Area chart" />;
};

export default AreaChart;
