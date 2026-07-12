import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
function Profile() {
  const [name, setName] = useState(() => {
  const profile =
    JSON.parse(
      localStorage.getItem("profile")
    );

  return profile?.name || "";
});

const [age, setAge] = useState(() => {
  const profile =
    JSON.parse(
      localStorage.getItem("profile")
    );

  return profile?.age || ""; 
 });

const [goal, setGoal] = useState(() => {
  const profile =
    JSON.parse(
      localStorage.getItem("profile")  // returns saved data or null if nothing saved 
    );

  return profile?.goal || "";  // undefined || "" == Left side missing Use right side, without  ?. this gives ERROR
}); 

useEffect(() => {

  localStorage.setItem("profile",JSON.stringify({     //
      name,
      age,
      goal
    })    // converts it into text so localStorage can store it
  );

}, [name, age, goal]);

  return (
    <div>
      <h1>Profile Page</h1>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}  //Take typed text and Store it in name
      />
      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter your goal"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />
    </div>
  );
}

export default Profile;