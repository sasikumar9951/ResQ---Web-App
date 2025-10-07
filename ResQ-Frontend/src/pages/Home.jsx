import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  getDoc,
} from "firebase/firestore";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [isCounting, setIsCounting] = useState(false);
  const [user, setUser] = useState(null);
  const [location, setLocation] = useState("Fetching location...");
  const [error, setError] = useState("");

  const auth = getAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let timer;
    if (isCounting && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0 && isCounting) {
      sendEmergencyAlert();
      setModalVisible(false);
      setIsCounting(false);
      setCountdown(10);
    }
    return () => clearTimeout(timer);
  }, [countdown, isCounting]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(
            `Lat: ${position.coords.latitude}, Lng: ${position.coords.longitude}`
          );
        },
        () => {
          setLocation("Location access denied");
        }
      );
    } else {
      setLocation("Geolocation not supported");
    }
  }, []);

  const startCountdown = () => {
    setModalVisible(true);
    setIsCounting(true);
    setCountdown(10);
  };

  const cancelAlert = () => {
    setModalVisible(false);
    setIsCounting(false);
    setCountdown(10);
  };

  const sendEmergencyAlert = async () => {
    if (!user) {
      setError("You must be logged in to send an alert!");
      return;
    }

    try {
      // Fetch user details from Firestore
      const userDocRef = doc(db, "users", user.uid);
      const userDocSnap = await getDoc(userDocRef);

      if (!userDocSnap.exists()) {
        setError("User data not found!");
        return;
      }

      const userData = userDocSnap.data();
      const mobileNumber = userData.mobile;
      const emergencyContact = userData.emergency_contact;

      // Store alert in Firestore
      await addDoc(collection(db, "alerts"), {
        name: user.displayName || userData.fullName || "Anonymous",
        email: user.email || userData.email || "No Email",
        mobile: mobileNumber || "No num",
        emergency_contact: emergencyContact || "No num",
        timestamp: serverTimestamp(),
        location: location,
      });

      // Call backend to send SMS
      await fetch("https://resq-backend-fl2k.onrender.com/send-alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user.displayName || userData.fullName,
          emergency_contact: emergencyContact,
          latitude: parseFloat(location.split(",")[0].split(":")[1]),
          longitude: parseFloat(location.split(",")[1].split(":")[1]),
        }),
      });

      alert("🚨 SOS Alert Sent! Emergency contact notified.");
    } catch (err) {
      console.error("Alert Error:", err);
      setError("Failed to send alert. Try again!");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/role-selection"); // Redirect to login page after logout
    } catch (err) {
      console.error("Logout Error:", err);
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand fw-bold text-danger" href="#">
            ResQ
          </a>
          <button
            className="btn btn-outline-light ms-auto"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="text-center py-5 bg-danger text-white">
        <h1 className="display-4 fw-bold">Emergency Alert System</h1>
        <p className="lead">
          Quickly notify authorities and loved ones in case of emergency.
        </p>
        <button
          className="btn btn-light btn-lg fw-bold"
          onClick={startCountdown}
        >
          🚨 ResQ
        </button>
      </header>

      {/* Features Section */}
      <section id="features" className="container text-center my-5">
        <h2 className="fw-bold">How ResQ Works</h2>
        <div className="row mt-4">
          <div className="col-md-4">
            <div className="card p-4 shadow">
              <h3>📢 Instant Alerts</h3>
              <p>Send emergency alerts with one tap.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 shadow">
              <h3>📍 Live Location</h3>
              <p>Share real-time location with authorities.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-4 shadow">
              <h3>👥 Trusted Contacts</h3>
              <p>Notify family & friends immediately.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Tips Section */}
      <section id="emergency-tips" className="container text-center my-5">
        <h2 className="fw-bold">Emergency Tips</h2>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            🚑 Stay calm and call emergency services immediately.
          </li>
          <li className="list-group-item">
            📍 Share your real-time location with trusted contacts.
          </li>
          <li className="list-group-item">
            🔦 Use a flashlight or signal for help if needed.
          </li>
          <li className="list-group-item">
            📱 Keep your phone charged in case of emergencies.
          </li>
        </ul>
      </section>

      {/* SOS Countdown Modal */}
      {modalVisible && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content text-center p-4">
              <h3 className="text-danger fw-bold">
                🚨 Sending Alert in {countdown}s
              </h3>
              <button className="btn btn-secondary mt-3" onClick={cancelAlert}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p>
          &copy; 2025 ResQ. All rights reserved. Developed by{" "}
          <a
            style={{ color: "white", textDecoration: "none" }}
            href="https://divinecoretech.in/"
          >
            DivineCore Technologies
          </a>
        </p>
      </footer>
    </div>
  );
};

export default Home;
