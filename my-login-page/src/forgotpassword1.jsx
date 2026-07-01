import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "./forgotpassword1.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email) {
      setError("Email is Required");
      setSuccess("");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/forgot-password",
        { email }
      );

      setError("");
      setSuccess(res.data.message);
    } catch (err) {
      setSuccess("");
      setError(err.response?.data?.message || "Something Went Wrong");
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-left"></div>

      <div className="forgot-right">
        <div className="forgot-box">
          <h2>Forgot Password</h2>
          <p className="subtitle">We’ll help you recover your account</p>

          <form onSubmit={handleReset}>
            <input
              type="email"
              placeholder="Enter Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">{success}</p>}

            <button type="submit">Send Reset</button>

            <p className="back-text">
              Back to <Link to="/">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;