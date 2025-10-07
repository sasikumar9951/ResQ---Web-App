import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("+91"); // Default value set to +91
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
        }
      );
    }
  }, []);

  const sendOtp = async () => {
    if (!phone.startsWith("+91") || phone.length < 13) {
      alert("Please enter a valid phone number in +91XXXXXXXXXX format");
      return;
    }

    try {
      setLoading(true);
      const confirmation = await signInWithPhoneNumber(
        auth,
        phone,
        window.recaptchaVerifier
      );
      setConfirmationResult(confirmation);
      alert("OTP sent to " + phone);
    } catch (error) {
      console.error("Error sending OTP:", error.message);
      alert("Failed to send OTP. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp) {
      alert("Enter the OTP received.");
      return;
    }

    try {
      setLoading(true);
      const result = await confirmationResult.confirm(otp);
      alert("Login Successful! ✅");
      navigate("/dashboard");
    } catch (error) {
      console.error("Error verifying OTP:", error.message);
      alert("Invalid OTP. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "22rem" }}>
        <h2 className="text-center text-danger fw-bold">Admin Login</h2>
        <p className="text-muted text-center">Login using OTP verification</p>

        {/* Phone Input */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <button
          className="btn btn-primary w-100 mb-3"
          onClick={sendOtp}
          disabled={loading}
        >
          {loading ? "Sending OTP..." : "Send OTP"}
        </button>

        {/* OTP Verification */}
        {confirmationResult && (
          <>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>

            <button
              className="btn btn-success w-100"
              onClick={verifyOtp}
              disabled={loading}
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </>
        )}
      </div>
      <div id="recaptcha-container"></div>
    </div>
  );
};

export default AdminLogin;
