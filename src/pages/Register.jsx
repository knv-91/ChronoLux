import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./auth.css";

export default function Register() {

  const { register } = useAuth();
  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [mobile,setMobile] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await register(name, email, password, mobile);

    if (success){
      // alert("Account Created!");
      navigate("/profile");
    } else {
      alert("Register failed")
    }
  };

  return (
    <div className="auth-wrapper">

      {/* Left Luxury Panel */}
      <div className="auth-visual register-visual">
        <div className="overlay">
          <h1>Join the Legacy</h1>
          <p>Create your luxury account today.</p>
        </div>
      </div>

      {/* Right Form */}
      <div className="auth-card">

        <form onSubmit={handleSubmit} className="auth-form">

          <h2>Create Account</h2>
          <p className="subtitle">Become part of timeless elegance</p>

          <div className="input-group">
            <input 
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            />
            <label>Name</label>
          </div>

          <div className="input-group">
            <input
              type="email"
              required
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
            <label>Email Address</label>
          </div>

          <div className="input-group">
            <input
              type="password"
              required
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />
            <label>Password</label>
          </div>

          <div className="input-group">
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e)=>setMobile(e.target.value)}
            />
            <label>Mobile Number</label>
          </div>

          <button type="submit" className="auth-btn">
            Create Account
          </button>

          <p className="switch">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>

        </form>

      </div>

    </div>
  );
}