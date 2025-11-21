import React, { useState } from "react";
import {
  BarChart, Bar,
  LineChart, Line,
  PieChart, Pie, Cell,
  Tooltip, Legend, XAxis, YAxis, CartesianGrid
} from "recharts";

const sampleData = [
  { date: "2025-01-01", value: 30 },
  { date: "2025-02-01", value: 55 },
  { date: "2025-03-01", value: 42 },
  { date: "2025-04-01", value: 70 },
  { date: "2025-05-01", value: 90 },
];

const ChartWidget = () => {
  const [chartType, setChartType] = useState("Bar");
  const [start, setStart] = useState("2025-01-01");
  const [end, setEnd] = useState("2025-12-31");

  const filtered = sampleData.filter(
    (item) => item.date >= start && item.date <= end
  );

  return (
    <div className="chart-widget p-5 bg-gray-100 rounded-2xl w-full max-w-3xl shadow-xl border border-gray-300">
      {/* Header */}
      <h2 className="text-xl font-semibold mb-4 text-gray-800 text-center">
        Chart Widget
      </h2>

      {/* Filters */}
      <div className="flex gap-4 mb-6 justify-center">
        <select
          className="border p-2 rounded-md bg-white shadow"
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
        >
          <option>Bar</option>
          <option>Line</option>
          <option>Pie</option>
        </select>

        <input
          type="date"
          className="border p-2 rounded-md bg-white shadow"
          value={start}
          onChange={(e) => setStart(e.target.value)}
        />

        <input
          type="date"
          className="border p-2 rounded-md bg-white shadow"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
        />
      </div>

      {/* Chart View */}
      <div className="flex justify-center p-3">
        {chartType === "Bar" && (
          <BarChart width={450} height={300} data={filtered}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" />
          </BarChart>
        )}

        {chartType === "Line" && (
          <LineChart width={450} height={300} data={filtered}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line dataKey="value" strokeWidth={2} />
          </LineChart>
        )}

        {chartType === "Pie" && (
          <PieChart width={400} height={300}>
            <Pie
              data={filtered}
              dataKey="value"
              nameKey="date"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {filtered.map((_, i) => (
                <Cell key={i} /> 
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        )}
      </div>
    </div>
  );
};

export default ChartWidget;
