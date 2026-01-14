import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
} from "recharts";

/* ---------- DATA ---------- */

const lineData = [
  { month: "Jan", sales: 20, leads: 40 },
  { month: "Feb", sales: 35, leads: 80 },
  { month: "Mar", sales: 75, leads: 60 },
  { month: "Apr", sales: 50, leads: 45 },
  { month: "May", sales: 40, leads: 65 },
  { month: "Jun", sales: 48, leads: 72 },
];

// Task 3 (Radial)
const radialData = [
  { name: "Red", value: 12, fill: "#fb7185" },
  { name: "Green", value: 16, fill: "#2dd4bf" },
  { name: "Yellow", value: 6, fill: "#facc15" },
  { name: "Grey", value: 4, fill: "#e5e7eb" },
  { name: "Blue", value: 14, fill: "#3b82f6" },
];

// Task 4 (Stacked with 4 engines)
const searchData = [
  { month: "Jan", google: 900, bing: 200, yahoo: 250, ask: 350 },
  { month: "Feb", google: 820, bing: 230, yahoo: 150, ask: 360 },
  { month: "Mar", google: 880, bing: 210, yahoo: 190, ask: 310 },
  { month: "Apr", google: 730, bing: 250, yahoo: 220, ask: 380 },
];

// Task 5 (Dashboard, 12 months)
const dashboardData = [
  { month: "January", sales: 3900 },
  { month: "February", sales: 3700 },
  { month: "March", sales: 2850 },
  { month: "April", sales: 4005 },
  { month: "May", sales: 3750 },
  { month: "June", sales: 2900 },
  { month: "July", sales: 3200 },
  { month: "August", sales: 3650 },
  { month: "September", sales: 4200 },
  { month: "October", sales: 3200 },
  { month: "November", sales: 3350 },
  { month: "December", sales: 3900 },
];

/* ---------- APP ---------- */

export default function App() {
  return (
    <div style={{ padding: 30 }}>
      {/* ========== TASK 1 ========== */}
      <h2>1-task: Line Chart (Sales & Leads)</h2>
      <LineChart width={500} height={250} data={lineData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="sales"
          stroke="#f97316"
          activeDot={{
            onClick: (_, payload) => console.log("Task1 Sales:", payload.payload),
          }}
        />

        <Line
          type="monotone"
          dataKey="leads"
          stroke="#0ea5e9"
          activeDot={{
            onClick: (_, payload) => console.log("Task1 Leads:", payload.payload),
          }}
        />
      </LineChart>

      <hr />

      {/* ========== TASK 2 ========== */}
      <h2>2-task: Bar Chart (Sales & Leads)</h2>
      <BarChart width={500} height={250} data={lineData}>
        <CartesianGrid />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />

        <Bar
          dataKey="sales"
          fill="#fb923c"
          onClick={(data) => console.log("Task2 Sales:", data)}
        />
        <Bar
          dataKey="leads"
          fill="#38bdf8"
          onClick={(data) => console.log("Task2 Leads:", data)}
        />
      </BarChart>

      <hr />

      {/* ========== TASK 3 ========== */}
      <h2>3-task: Radial Chart (Colors)</h2>
      <div style={{ width: 520, height: 320 }}>
        <ResponsiveContainer>
          <RadialBarChart
            cx="50%"
            cy="55%"
            innerRadius="20%"
            outerRadius="90%"
            barSize={30}
            data={radialData}
          >
            <RadialBar
              dataKey="value"
              minAngle={15}
              background
              clockWise
              onClick={(d) => console.log("Task3 Radial:", d)}
            />
            <Legend
              iconType="square"
              layout="horizontal"
              verticalAlign="top"
              align="center"
            />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>

      <hr />

      {/* ========== TASK 4 ========== */}
      <h2 style={{ marginTop: 20 }}>4-task: Most Popular Search Engines</h2>
      <BarChart width={650} height={340} data={searchData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis
          label={{
            value: "Number of visitors in Millions",
            angle: -90,
            position: "insideLeft",
          }}
        />
        <Tooltip />

        <Bar
          dataKey="google"
          stackId="a"
          fill="#ef4444"
          onClick={(d) => console.log("Task4 Google:", d)}
        />
        <Bar
          dataKey="bing"
          stackId="a"
          fill="#f59e0b"
          onClick={(d) => console.log("Task4 Bing:", d)}
        />
        <Bar
          dataKey="yahoo"
          stackId="a"
          fill="#0ea5e9"
          onClick={(d) => console.log("Task4 Yahoo:", d)}
        />
        <Bar
          dataKey="ask"
          stackId="a"
          fill="#a3a635"
          onClick={(d) => console.log("Task4 Ask:", d)}
        />
      </BarChart>

      <hr />

      {/* ========== TASK 5 ========== */}
      <h2>5-task: Sales Dashboard (Area)</h2>

      <div
        style={{
          width: 900,
          padding: 28,
          borderRadius: 18,
          background: "linear-gradient(135deg, #7c3aed, #6366f1)",
          boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
        }}
      >
        <div
          style={{
            color: "white",
            fontSize: 42,
            fontWeight: 800,
            marginBottom: 18,
          }}
        >
          📊 Sales Dashboard
        </div>

        <div
          style={{
            background: "white",
            borderRadius: 18,
            padding: 22,
            boxShadow: "0 12px 24px rgba(0,0,0,0.18)",
          }}
        >
          <AreaChart width={820} height={360} data={dashboardData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" angle={-30} textAnchor="end" height={70} />
            <YAxis />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="sales"
              stroke="#9ca3af"
              fill="#e5e7eb"
              activeDot={{
                r: 6,
                onClick: (_, payload) =>
                  console.log("Task5 Sales point:", payload.payload),
              }}
            />
          </AreaChart>
        </div>
      </div>
    </div>
  );
}
