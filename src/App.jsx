import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";
import {
  useState,
  useEffect
} from "react";

import Home from "./pages/Home";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";

function App() {



  const [theme, setTheme] = useState(() => {

  const savedTheme =
    localStorage.getItem("theme");
  if (savedTheme) {
    return savedTheme;
  }
  return "dark";
});


useEffect(() => {
  localStorage.setItem("theme",theme);
}, [theme]);


  return ( 
    <div className={theme}>
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />

        <Route
          path="/s ettings"
          element={<Settings theme={theme} 
           setTheme={setTheme} />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

    </BrowserRouter>
    </div>
  );
}

export default App;