import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        navigate("/home"); // Redirect if already logged in
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home"); // Redirect after successful login
    } catch (err) {
      if (err.code === "auth/user-not-found") {
        setError("🚨 No account found. Please sign up.");
      } else if (err.code === "auth/wrong-password") {
        setError("🚨 Incorrect password! Please try again.");
      } else if (err.code === "auth/too-many-requests") {
        setError("🚨 Too many failed attempts. Try again later.");
      } else {
        setError("🚨 Login failed! Please check your details.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
    navigate("/login/public"); // Redirect to login page after logout
  };

  return (
    <div>
      {/* Navbar (with Correct Spacing) */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container d-flex justify-content-between align-items-center">
          <span className="navbar-brand fw-bold text-danger">ResQ</span>
          {user && (
            <button className="btn btn-danger btn-sm" onClick={handleLogout}>
              Log Out
            </button>
          )}
        </div>
      </nav>

      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card shadow-lg p-4" style={{ width: "400px" }}>
          {user ? (
            <>
              <h2 className="fw-bold text-center text-success">
                ✅ Logged in as {user.email}
              </h2>
              <button
                className="btn btn-danger w-100 mt-3"
                onClick={handleLogout}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <h2 className="fw-bold text-center text-primary">Login</h2>
              {error && <p className="alert alert-danger">{error}</p>}
              <form className="mt-4" onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>
              <p className="mt-3 text-center">
                Don't have an account?{" "}
                <span
                  className="fw-bold text-danger"
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate("/signup/public")}
                >
                  Sign Up
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
