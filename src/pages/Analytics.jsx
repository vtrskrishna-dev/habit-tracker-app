import {
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
function Analytics() {
//Loading Previous Saved Habits 
  const savedHabits =
    localStorage.getItem("habits");

  const habits =
    savedHabits
      ? JSON.parse(savedHabits)
      : [];
       
// Length of HABITS COMPLETED
      const completedHabits =
  habits.filter(
    habit => habit.completed
  ).length;
  const streak = completedHabits;
// COMPLETION RATE
  const completionRate =
  habits.length === 0
    ? 0
    : Math.round((completedHabits / habits.length) * 100);
    const data = [
  {
    name: "Completed",
    value: completedHabits
  },
  {
    name: "Remaining",
    value: habits.length - completedHabits
  }
];
const COLORS = [
  "#22c55e",
  "#ef4444"
];

  return (
     
<div className="analytics-container">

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
<h3>Progress</h3>

<div className="progress-bar">

  <div
    className="progress-fill"
    style={{
      width: `${completionRate}%`
    }}
  ></div>

</div>
 
<p>{completionRate}% Completed</p>
<PieChart width={200} height={250}>
<Pie
  data={data}
  dataKey="value"
  cx="50%"
  cy="50%"
  outerRadius={80}
>
  {data.map((entry, index) => ( 
    <Cell
      key={index}
      fill={COLORS[index]}
    />
  ))}
 <Legend />
</Pie>
</PieChart>
      <h2>Habit Status</h2>
      <ul>
        {habits.map((habit, index) => (
          <li key={index}>
            {habit.completed ? "✅" : "❌"} {habit.name}
            </li>
          ))}
          </ul>
</div>
);
}
export default Analytics;