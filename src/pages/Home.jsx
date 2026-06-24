import { Link } from "react-router-dom";
import HabitItem from "../components/HabitItem";
import { useState, useEffect } from "react";
import "../App.css";

function Home() {
  const [habit, setHabit] = useState("");

  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habits");

    if (savedHabits) {
      return JSON.parse(savedHabits);
    }

    return [];
  });

  const addHabit = () => {
    if (habit.trim() === "") return;

    setHabits([
      ...habits,
      {
        name: habit,
        completed: false,
      },
    ]);

    setHabit("");
  };

  useEffect(() => {
    localStorage.setItem(
      "habits",
      JSON.stringify(habits)
    );
  }, [habits]);

  return (
    <div className="analytics-container">

      <h1>Habit Tracker</h1>

      <nav className="navbar">
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/analytics">Analytics</Link>
        {" | "}
        <Link to="/settings">Settings</Link>
        {" | "}
        <Link to="/profile">Profile</Link>
      </nav>

      <br />

      <input
        type="text"
        placeholder="Enter habit name"
        value={habit}
        onChange={(e) => setHabit(e.target.value)}
      />

      <button onClick={addHabit}>
        Add Habit
      </button>

      <h2>Today's Habits</h2>

      <p>
        Completed:
        {
          habits.filter(
            habit => habit.completed
          ).length
        }
        /
        {habits.length}
      </p>

      <ul>
        {habits.map((item, index) => (
          <HabitItem
            key={index}
            item={item}
            index={index}
            habits={habits}
            setHabits={setHabits}
          />
        ))}
      </ul>

    </div>
  );
}

export default Home;