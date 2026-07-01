import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";

function LoginPage() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      navigate("/dashboard");
    }

  }, []);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        {
          email: formData.email,
          password: formData.password
        }
      );
      

      // token save
      localStorage.setItem(
        "token",
        res.data.token
      );

      // current user save
      localStorage.setItem(
        "currentUser",
        formData.email
      );

      setMessage(res.data.message);

      // dashboard redirect
      setTimeout(() => {
        if(res.data.user.isAdmin){
        navigate("/admin/dashboard");
        return;
      }
        navigate("/dashboard");

      }, 1000);

    } catch (err) {

      setMessage(err.response.data.message);

    }
  };

  return (

    <div className="container">

      <form onSubmit={handleSubmit}>

        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <div>
         <Link
                to="/forgot-password"
                className="forgot-link"
              >
                Forgot Password?
              </Link>

            </div>
        <button type="submit">
          Login
        </button>

        <p>{message}</p>

        <h5>
          Don't have account?
          <Link to="/"> Register</Link>
        </h5>
        
      </form>

    </div>
  );
}

export default LoginPage;