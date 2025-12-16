import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const fullData = [
  { month: "Jan", Purchase: 55000, Sales: 48000 },
  { month: "Feb", Purchase: 60000, Sales: 50000 },
  { month: "Mar", Purchase: 45000, Sales: 40000 },
  { month: "Apr", Purchase: 37000, Sales: 42000 },
  { month: "May", Purchase: 30000, Sales: 39000 },
  { month: "Jun", Purchase: 55000, Sales: 43000 },
  { month: "Jul", Purchase: 35000, Sales: 33000 },
  { month: "Aug", Purchase: 25000, Sales: 53000 },
  { month: "Sep", Purchase: 55000, Sales: 23000 },
  { month: "Oct", Purchase: 51000, Sales: 40000 },
  { month: "Nov", Purchase: 25000, Sales: 30000 },
  { month: "Dec", Purchase: 35000, Sales: 53000 },
];

export default function SalesBarChart() {
  const [range, setRange] = useState("last6");

  const getFilteredData = () => {
    if (range === "full") return fullData;
    if (range === "first6") return fullData.slice(0, 6);
    return fullData.slice(-6);
  };

  return (
    <div>
      <div className="mb-4  flex justify-between items-center">
        <h2 className="font-medium mb-4 text-gray-600">Sales Record</h2>

        <div className="">
          <select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className=" p-1 px-3"
          >
            <option value="last6">Last 6 Months</option>
            <option value="first6">First 6 Months</option>
            <option value="full">Full Year</option>
          </select>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={getFilteredData()} barGap={6}>
          <defs>
            <linearGradient id="gradientPurchase" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#817AF3" />
              <stop offset="48%" stopColor="#74B0FA" />
              <stop offset="100%" stopColor="#79D0F1" />
            </linearGradient>
            <linearGradient id="gradientSales" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#46A46C" />
              <stop offset="48%" stopColor="#51CC5D" />
              <stop offset="100%" stopColor="#57DA65" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip
            contentStyle={{
              backgroundColor: "#f9fafb",
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              color: "#111827",
              fontSize: "14px",
            }}
            labelStyle={{
              color: "#009ED8",
              fontWeight: "600",
            }}
            itemStyle={{
              color: "#0ACF83",
            }}
          />

          <Legend />
          <Bar
            dataKey="Purchase"
            fill="url(#gradientPurchase)"
            barSize={15}
            radius={[10, 10, 0, 0]}
          />
          <Bar
            dataKey="Sales"
            fill="url(#gradientSales)"
            barSize={15}
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
