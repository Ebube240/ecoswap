import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css";



const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-container">

      <div className="login-card">

        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Login and start sharing.</p>

        <form className="login-form">
          
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="login-btn" type="submit">
            Login
          </button>
        </form>

        <p className="login-footer">
          Don't have an account?
          <Link to="/signup" className="login-link"> Create one</Link>
        </p>

      </div>

    </div>
  );
};

export default Login;
