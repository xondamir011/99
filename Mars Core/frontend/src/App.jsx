import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";

function App() {
  const [user, setUser] = useState(null);
  const [lang, setLang] = useState("ozbek");

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login"; 
  };

  useEffect(() => {
    const saved = localStorage.getItem("user");

    if (saved && saved !== "undefined") {
      try {
        setUser(JSON.parse(saved));
      } catch (err) {
        localStorage.removeItem("user");
        setUser(null);
      }
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={
            <Login
              lang={lang}
              setLang={setLang}
              setUser={setUser}
            />
          }/>

        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard
                setLang={setLang}
                lang={lang}
                user={user}
                setUser={setUser}
                handleLogout={handleLogout}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;