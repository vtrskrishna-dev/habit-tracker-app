function HabitItem({
  item,
  index,
  habits,
  setHabits
}) {

  return (
    <li>
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => {
          const updatedHabits = [...habits];

          updatedHabits[index].completed =
            !updatedHabits[index].completed;

          setHabits(updatedHabits); //Update the habit list
        }}
      />

      {item.name}

      <button
        onClick={() => {const updatedHabits = habits.filter((_, i) => i !== index); 
           //i= index of Selected Value

          setHabits(updatedHabits);
        }}
      >
        Delete
      </button>
    </li>
  );
}

export default HabitItem;