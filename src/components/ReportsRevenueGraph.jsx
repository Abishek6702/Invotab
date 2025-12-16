import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const baseData = {
  Daily: [
    { month: "Mon", revenue: 12000, profit: 10000 },
    { month: "Tue", revenue: 14000, profit: 11000 },
    { month: "Wed", revenue: 18000, profit: 15000 },
    { month: "Thu", revenue: 20000, profit: 16000 },
    { month: "Fri", revenue: 19000, profit: 14000 },
    { month: "Sat", revenue: 22000, profit: 17000 },
    { month: "Sun", revenue: 25000, profit: 18000 },
  ],
  Weekly: [
    { month: "Week 1", revenue: 25000, profit: 42000 },
    { month: "Week 2", revenue: 34000, profit: 32000 },
    { month: "Week 3", revenue: 48000, profit: 45000 },
    { month: "Week 4", revenue: 57000, profit: 46000 },
  ],
  Monthly: [
    { month: "Sep", revenue: 25000, profit: 42000 },
    { month: "Oct", revenue: 34000, profit: 32000 },
    { month: "Nov", revenue: 48000, profit: 45000 },
    { month: "Dec", revenue: 57000, profit: 46000 },
    { month: "Jan", revenue: 53000, profit: 44000 },
    { month: "Feb", revenue: 64000, profit: 43000 },
    { month: "Mar", revenue: 39000, profit: 50000 },
    { month: "Apr", revenue: 39000, profit: 50000 },
    { month: "May", revenue: 53000, profit: 44000 },
    { month: "Jun", revenue: 48000, profit: 45000 },
    { month: "Jul", revenue: 25000, profit: 42000 },
    { month: "Aug", revenue: 39000, profit: 50000 },
  ],
  Yearly: [
    { month: "2021", revenue: 300000, profit: 220000 },
    { month: "2022", revenue: 420000, profit: 340000 },
    { month: "2023", revenue: 510000, profit: 390000 },
    { month: "2024", revenue: 580000, profit: 470000 },
  ],
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-lg shadow p-3">
        <p className="text-xs text-gray-500">This Period</p>
        {payload.map((entry, index) => (
          <p
            key={index}
            className={`text-sm font-semibold ${
              entry.name === "Revenue" ? "text-emerald-500" : "text-sky-500"
            }`}
          >
            {entry.name}: {Intl.NumberFormat().format(entry.value)}
          </p>
        ))}
        <p className="text-xs text-gray-400">{label}</p>
      </div>
    );
  }
  return null;
};

const ReportsRevenueGraph = () => {
  const [filter, setFilter] = useState("Monthly");

  return (
    <div className="w-full h-96 bg-white rounded-lg p-4">
      <div className="flex items-center justify-between mb-6">
        <p className="font-medium text-gray-600">Profit & Revenue</p>
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-1 text-sm rounded-md border border-gray-300 text-gray-700 bg-white  outline-none"
          >
            {["Daily", "Weekly", "Monthly", "Yearly"].map((period) => (
              <option key={period} value={period}>
                {period}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={baseData[filter]}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94A3B8" }}
          />
          <YAxis
            tickFormatter={(value) => value.toLocaleString()}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94A3B8" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#0ACF83"
            strokeWidth={4}
            dot={{ r: 0 }}
            activeDot={{ r: 6 }}
            name="Revenue"
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#009ED8"
            strokeWidth={4}
            dot={{ r: 0 }}
            name="Profit"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ReportsRevenueGraph;
