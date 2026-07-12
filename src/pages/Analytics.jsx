import { PieChart, Pie, Cell, Legend } from "recharts";
import Navbar from "../Components/Navbar";

function Analytics() {
  const savedHabits = localStorage.getItem("habits");
  const habits = savedHabits ? JSON.parse(savedHabits) : [];

  const completedHabits = habits.filter((habit) => habit.completed).length;
  const streak = completedHabits;
  const completionRate = habits.length === 0 ? 0 : Math.round((completedHabits / habits.length) * 100);
  const data = [
    { name: "Completed", value: completedHabits },
    { name: "Remaining", value: habits.length - completedHabits },
  ];
  const COLORS = ["#38bdf8", "#f43f5e"];

  return (
    <div className="analytics-container">
      <Navbar />
      <h1>Analytics</h1>

      <div className="stats-container">
        <div className="card">
          <h3>Total Habits</h3>
          <p>{habits.length}</p>
        </div>
        <div className="card">
          <h3>Completed</h3>
          <p>{completedHabits}</p>
        </div>
        <div className="card">
          <h3>Rate</h3>
          <p>{completionRate}%</p>
        </div>
        <div className="card">
          <h3>Current Streak</h3>
          <p>{streak} Days</p>
        </div>
      </div>

      <div className="analytics-hero">
        <div className="analytics-panel">
          <h3>Progress</h3>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${completionRate}%` }}></div>
          </div>
          <p style={{ marginTop: "12px" }}>{completionRate}% Completed</p>

          <PieChart width={240} height={250}>
            <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={80}>
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </div>

        <div className="analytics-panel">
          <h2>Habit Status</h2>
          <ul className="analytics-list">
            {habits.map((habit, index) => (
              <li key={index}>{habit.completed ? "✅" : "❌"} {habit.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Analytics;