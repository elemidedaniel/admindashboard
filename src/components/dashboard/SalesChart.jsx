import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  LineChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { BarChart3, LineChart as LineChartIcon } from "lucide-react";

const data = [
  { name: "Jan", sales: 20000, profit: 5000 },
  { name: "Feb", sales: 35000, profit: 12000 },
  { name: "Mar", sales: 48000, profit: 18000 },
  { name: "Apr", sales: 60000, profit: 22000 },
  { name: "May", sales: 72000, profit: 25000 },
  { name: "Jun", sales: 65000, profit: 20000 },
  { name: "Jul", sales: 70000, profit: 23000 },
  { name: "Aug", sales: 75000, profit: 27000 },
  { name: "Sep", sales: 68000, profit: 21000 },
  { name: "Oct", sales: 72000, profit: 24000 },
  { name: "Nov", sales: 80000, profit: 30000 },
  { name: "Dec", sales: 85000, profit: 32000 },
];

const SalesChart = () => {
  const [chartType, setChartType] = useState("bar");
  const isDark = document.documentElement.classList.contains("dark");

  const toggleChart = () => {
    setChartType((prev) => (prev === "bar" ? "line" : "bar"));
  };

  /* Shared colors */
  const axisColor = isDark ? "#9CA3AF" : "#6B7280";
  const gridHover = isDark ? "#1F2937" : "#F3F4F6";
  const tooltipBg = isDark ? "#111827" : "#FFFFFF";
  const tooltipBorder = isDark ? "#374151" : "#E5E7EB";
  const tooltipText = isDark ? "#E5E7EB" : "#111827";

  return (
    <div className="
      lg:col-span-2 h-[500px] flex flex-col justify-between
      bg-white dark:bg-gray-900
      rounded-2xl p-6 shadow-sm
      transition-colors
    ">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-md md:text-xl font-semibold text-gray-800 dark:text-gray-100">
          Sales & Profit Overview
        </h3>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleChart}
            className="
              flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm
              bg-gray-100 text-gray-700
              dark:bg-gray-800 dark:text-gray-200
              hover:bg-gray-200 dark:hover:bg-gray-700
              transition
            "
          >
            {chartType === "bar" ? (
              <>
                <LineChartIcon size={16} />
                Line View
              </>
            ) : (
              <>
                <BarChart3 size={16} />
                Bar View
              </>
            )}
          </button>

          <button className="
            px-3 py-1.5 rounded-lg text-sm
            bg-blue-100 text-blue-700
            dark:bg-blue-500/20 dark:text-blue-300
            hover:bg-blue-200 dark:hover:bg-blue-500/30
            transition
          ">
            Export
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "bar" ? (
            <BarChart data={data} barSize={24}>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: axisColor, fontSize: 12 }}
              />
              <YAxis
                domain={[0, 90000]}
                ticks={[0, 20000, 40000, 60000, 80000, 90000]}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v / 1000}k`}
                tick={{ fill: axisColor, fontSize: 12 }}
              />
              <Tooltip
                formatter={(v) => `$${v.toLocaleString()}`}
                cursor={{ fill: gridHover }}
                contentStyle={{
                  backgroundColor: tooltipBg,
                  border: `1px solid ${tooltipBorder}`,
                  color: tooltipText,
                  borderRadius: 8,
                }}
              />
              <Legend />
              <Bar dataKey="sales" fill="#60A5FA" radius={[8, 8, 0, 0]} />
              <Bar dataKey="profit" fill="#34D399" radius={[8, 8, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={data}>
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: axisColor, fontSize: 12 }}
              />
              <YAxis
                domain={[0, 90000]}
                ticks={[0, 20000, 40000, 60000, 80000, 90000]}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `${v / 1000}k`}
                tick={{ fill: axisColor, fontSize: 12 }}
              />
              <Tooltip
                formatter={(v) => `$${v.toLocaleString()}`}
                contentStyle={{
                  backgroundColor: tooltipBg,
                  border: `1px solid ${tooltipBorder}`,
                  color: tooltipText,
                  borderRadius: 8,
                }}
              />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#60A5FA" strokeWidth={3} />
              <Line type="monotone" dataKey="profit" stroke="#34D399" strokeWidth={3} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
