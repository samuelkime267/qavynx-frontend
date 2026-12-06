import { ArcElement, Chart as ChartJS, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

type DonutChartProps = {
  data: {
    labels: string[];
    datasets: {
      data: number[];
      backgroundColor: string[];
      borderWidth?: number;
    }[];
  };
};

const buildSummary = (data: DonutChartProps["data"]) => {
  const values = data.datasets[0]?.data ?? [];
  return data.labels
    .map((label, index) => `${label}: ${values[index] ?? 0}`)
    .join(". ");
};

export default function DonutChart({ data }: DonutChartProps) {
  return (
    <figure className="w-full h-full aspect-square max-w-56 mx-auto overflow-hidden">
      <div aria-hidden="true" className="w-full h-full">
        <Doughnut
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
            },
            cutout: "62%",
          }}
        />
      </div>
      <figcaption className="sr-only">
        Donut chart. {buildSummary(data)}
      </figcaption>
    </figure>
  );
}
