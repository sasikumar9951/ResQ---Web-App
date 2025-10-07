import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { auth } from "./firebase";
import { useEffect, useState } from "react";
import Login from "./pages/Login"; // Public Login
import AdminLogin from "./pages/AdminLogin"; // Admin OTP Login
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import RoleSelection from "./pages/RoleSelection";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <Routes>
        {/* Default Route to Role Selection */}
        <Route
          path="/"
          element={<Navigate to={user ? "/home" : "/role-selection"} />}
        />

        {/* Role Selection Page */}
        <Route path="/role-selection" element={<RoleSelection />} />

        {/* Public Login & Signup */}
        <Route path="/login/public" element={<Login />} />
        <Route path="/signup/public" element={<Signup />} />

        {/* Admin OTP Login */}
        <Route path="/login/admin" element={<AdminLogin />} />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={user ? <Home /> : <Navigate to="/login/public" />}
        />
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/login/admin" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
