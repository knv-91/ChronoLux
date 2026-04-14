import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";
import "./navbar.css";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

export default function Navbar() {

  const { cart, setIsOpen } = useCart();
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <nav className="premium-navbar light">
      <div className="nav-container">

        {/* Logo */}
        <NavLink to="/" className="logo">
          Chrono<span>Lux</span>
        </NavLink>

        {/* Links */}
        <div className="nav-links">
          <NavLink to="/" className="link">Home</NavLink>
          <NavLink to="/watches" className="link">Watches</NavLink>
          <NavLink to="/collections" className="link">Collections</NavLink>
          <NavLink to="/contact" className="link">Contact</NavLink>
        </div>

        {/* Right Section */}
        <div className="right-section">

          <div className="search-box">
            <FaSearch />
            <input placeholder="Search watches..." />
          </div>

          <div className="cart" onClick={() => setIsOpen(true)}>
            <FaShoppingCart />
            <span className="badge">
              {cart.reduce((sum, i) => sum + i.qty, 0)}
            </span>
          </div>
          
          {user ? (
            <div className="user-box">

              <span className="username" onClick={() => navigate("/profile")}>
                👤 {user.name || user.email}
              </span>
            </div>

          ) : (
            <NavLink to="/login" className="profile-btn">
              <FaUser /> Login
            </NavLink>
          
          )}

        </div>

      </div>
    </nav>
  );
}