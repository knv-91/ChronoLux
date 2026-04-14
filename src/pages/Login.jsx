import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./auth.css";

export default function Login() {

  const { login } = useAuth();
  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault()

    const result = await login(email, password)

    if (result.success) {

      const pending = JSON.parse(localStorage.getItem("pendingAction"))

      if (pending) {
        localStorage.removeItem("pendingAction")

        if (pending.type === "wishlist") {
          const wishlist = JSON.parse(localStorage.getItem("wishlist")) || []

          wishlist.push(pending.product)

          localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
          )
        }

        if (pending.type === "cart") {
          const cart = JSON.parse(localStorage.getItem("cart")) || []

          cart.push(pending.product)

          localStorage.setItem("cart", JSON.stringify(cart))
        }
      }

      navigate("/watches")

    } else {
      alert(result.message)
    }
  }

  return (
    <div className="auth-wrapper">

      {/* Left Luxury Panel */}
      <div className="auth-visual">
        <div className="overlay">
          <h1>Timeless Precision</h1>
          <p>Enter the world of luxury horology.</p>
        </div>
      </div>

      {/* Right Form */}
      <div className="auth-card">

        <form onSubmit={handleSubmit} className="auth-form">

          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to continue</p>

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

          <button type="submit" className="auth-btn">
            Sign In
          </button>

          <p className="switch">
            Don't have an account? <Link to="/register">Create one</Link>
          </p>

        </form>

      </div>

    </div>
  );
}