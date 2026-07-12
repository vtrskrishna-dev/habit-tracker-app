// Single habit row component
// Props:
// - item: the habit object { name, completed, history }
// - index: position in the list
// - habits, setHabits: parent's state and updater
function HabitItem({ item, index, habits, setHabits }) {
  // Toggle the completed state for this habit
    // clone the array to avoid mutating state directly
    // flip the completed boolean
    const toggleComplete = () => {
  console.log("Before:", item.completed);

  const updatedHabits = [...habits];

  updatedHabits[index] = {
    ...updatedHabits[index],
    completed: !updatedHabits[index].completed,
  };

  console.log("After:", updatedHabits[index].completed);

  setHabits(updatedHabits);
};
  // Remove this habit from the list
  const deleteHabit = () => {
    console.log("deleteHabit called for:", item.name, index);
    setHabits(habits.filter((_, i) => i !== index));
  };

  return (
    <li
      className="habit-card"
      onClick={(e) => {
        // If user clicked the delete button or the native input, don't toggle here
        if (e.target.closest(".delete-btn")) return;
        if (e.target.tagName === "INPUT") return;
        // fallback: toggle when clicking the row
        toggleComplete();
      }}
    >
      <div className="habit-card-inner">
        <div className="habit-card-front">
          {/* Clicking the label toggles the hidden native checkbox; we keep the native input accessible */}
          <label
            className="checkbox-label"
            onClick={(e) => {
              // If the native input was clicked, let its onChange handle it.
              if (e.target && e.target.tagName === "INPUT") return;
              toggleComplete();
            }}
          >
            <input
              type="checkbox"
              checked={item.completed}
              onChange={toggleComplete}
              aria-label={`Mark ${item.name} complete`}
            />
            <span className="checkbox-custom" />
          </label>

          <div className="habit-text">
            <span className="habit-name">{item.name}</span>
            <small>{item.history.length} day streak</small>
          </div>

          <button type="button" className="delete-btn" onClick={deleteHabit}>
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}

export default HabitItem;