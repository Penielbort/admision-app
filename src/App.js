import React, { useState, useEffect } from "react";
import Login from "./Login";
import Signup from "./Signup";
import ApplyForm from "./ApplyForm";
import Dashboard from "./Dashboard";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState("login");

  // stay logged in if the page gets refreshed
  useEffect(() => {
    const saved = localStorage.getItem("currentUser");
    if (saved) {
      setCurrentUser(JSON.parse(saved));
      setView("dashboard");
    }
  }, []);

  function handleLogin(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    setCurrentUser(user);
    setView("dashboard");
  }

  function handleLogout() {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    setView("login");
  }

  return (
    <div>
      {currentUser && (
        <div className="top-bar">
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}

      {view === "login" && <Login onLogin={handleLogin} goToSignup={() => setView("signup")} />}

      {view === "signup" && (
        <Signup onSignup={handleLogin} goToLogin={() => setView("login")} />
      )}

      {view === "apply" && currentUser && (
        <ApplyForm userEmail={currentUser.email} onSubmitted={() => setView("dashboard")} />
      )}

      {view === "dashboard" && currentUser && (
        <Dashboard userEmail={currentUser.email} onApplyAgain={() => setView("apply")} />
      )}
    </div>
  );
}

export default App;
