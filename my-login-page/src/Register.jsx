import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./App.css";

function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/user/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      setMessage(res.data.message);

    } catch (err) {
      setMessage(err.response.data.message);
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>

        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />

        <button type="submit">Register</button>

        <p>{message}</p>

        <h5>
          Already have account? <Link to="/login">Login</Link>
        </h5>
      </form>
    </div>
  );
}

export default RegisterPage;