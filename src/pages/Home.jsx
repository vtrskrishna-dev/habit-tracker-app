// Home page: shows dashboard, input, and list of habits
import HabitItem from "../Components/HabitItem";
import { useState, useEffect, useRef } from "react";
import "../App.css";
import Navbar from "../Components/Navbar";
// Avatar image: place your image at `client/public/avatar.jpg` (served at /avatar.jpg)

function Home() {
  // stable string for today's date (used for resets and history)
  const today = new Date().toDateString();
  // ref to the page container so we can read mouse position for parallax
  const containerRef = useRef(null);
  // controlled input state for the new habit name
  const [habit, setHabit] = useState("");

  const [habits, setHabits] = useState(() => {
    const savedHabits = localStorage.getItem("habits");
    const lastSavedDate = localStorage.getItem("lastSavedDate");

    if (!savedHabits) {
      localStorage.setItem("lastSavedDate", today);
      return [];
    }

    let parsedHabits = JSON.parse(savedHabits);

    if (lastSavedDate !== today) {
      parsedHabits = parsedHabits.map((habit) => ({
        ...habit,
         completed: false,
      }));
      localStorage.setItem("habits", JSON.stringify(parsedHabits));
      localStorage.setItem("lastSavedDate", today);
    }

    return parsedHabits;
  });

  const addHabit = () => {
    // don't add empty names
    if (habit.trim() === "") return;

    // append new habit object
    setHabits([
      ...habits,
      {
        name: habit.trim(),
        completed: false,
        history: [],
      },
    ]);
    // clear input after adding
    setHabit("");
  };

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    const lastSavedDate = localStorage.getItem("lastSavedDate");
    if (!lastSavedDate) {
      localStorage.setItem("lastSavedDate", today);
      return;
    }

    if (lastSavedDate !== today) {
      setHabits((currentHabits) =>
        currentHabits.map((habit) => ({
          ...habit,
          completed: false,
        }))
      );
      localStorage.setItem("lastSavedDate", today);
    }
  }, [today]);

  // Mouse-driven parallax & spotlight
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5; // -0.5..0.5
      const mx = ((e.clientX - rect.left) / rect.width) * 100 + "%"; // 0%..100%
      const my = ((e.clientY - rect.top) / rect.height) * 100 + "%";

      el.style.setProperty("--px", px);
      el.style.setProperty("--py", py);
      el.style.setProperty("--mx", mx);
      el.style.setProperty("--my", my);
    };

    const onLeave = () => {
      el.style.setProperty("--px", 0);
      el.style.setProperty("--py", 0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // derived values for UI
  const completedCount = habits.filter((habit) => habit.completed).length;
  const progress = habits.length ? (completedCount / habits.length) * 100 : 0;

  return (
    <div className="page-shell" ref={containerRef}>
      <Navbar />

      <main className="hero-panel">
        <section className="hero-copy">
          <p className="eyebrow">3D Habit Tracker</p>
          <h1>Build better daily habits</h1>
          <p className="hero-text">
            Track progress with a polished sky-blue and black 3D interface, glassmorphism cards, and animated habit feedback.
          </p>

          <div className="status-grid">
            <div className="status-card">
              <span>Completed</span>
              <strong>{completedCount}</strong>
            </div>
            <div className="status-card">
              <span>Total Habits</span>
              <strong>{habits.length}</strong>
            </div>
            <div className="status-card">
              <span>Progress</span>
              <strong>{Math.round(progress)}%</strong>
            </div>
          </div>

          <div className="input-row">
            <input
              type="text"
              placeholder="Add a new habit"
              value={habit}
              onChange={(e) => setHabit(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addHabit();
              }}
            />
            <button onClick={addHabit}>Add Habit</button>
          </div>

          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </section>

        <section className="habit-stage">
          <div className="habits-header">
            <h2>Today's Habits</h2>
            <p>{completedCount} / {habits.length} complete</p>
          </div>

          <ul className="habit-grid">
            {habits.length === 0 ? (
              <li className="empty-state">No habits yet. Add one to start tracking.</li>
            ) : (
              habits.map((item, index) => (
                <HabitItem
                  key={index}
                  item={item}
                  index={index}
                  habits={habits}
                  setHabits={setHabits}
                />
              ))
            )}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default Home;