import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

type BarChartProps = {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string | string[];
      borderRadius: number;
      borderSkipped?: boolean;
    }[];
  };
};

const buildSummary = (data: BarChartProps["data"]) =>
  data.labels
    .map((label, index) => {
      const values = data.datasets
        .map((dataset) => `${dataset.label} ${dataset.data[index] ?? 0}`)
        .join(", ");
      return `${label}: ${values}`;
    })
    .join(". ");

export default function BarChart({ data }: BarChartProps) {
  return (
    <figure className="w-full h-full aspect-[2/1] grid grid-cols-1 overflow-hidden">
      <div aria-hidden="true" className="w-full h-full">
        <Bar
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
              legend: {
                display: false,
              },
            },
            scales: {
              y: {
                ticks: {
                  maxTicksLimit: 5,
                },
                grid: {},
              },
              x: {
                grid: {
                  display: false,
                },
              },
            },
          }}
        />
      </div>
      <figcaption className="sr-only">
        Bar chart. {buildSummary(data)}
      </figcaption>
    </figure>
  );
}
