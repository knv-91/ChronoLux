import { useState } from "react";
import { FaHeart, FaRegHeart, FaStar, FaShoppingCart } from "react-icons/fa";
import "./productCard.css";
import { Link } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { requireLogin } from "../../utils/requireLogin";

export default function ProductCard({ id, image, name, price, rating }) {
  const [wish, setWish] = useState(false);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
  <div className="product-card">

    {/* Wishlist Icon */}
    <div 
    className={`wishlist-icon ${isInWishlist(id) ? "active" : ""}`} 
    onClick={(e) => {
      e.stopPropagation()

      const allowed = requireLogin(navigate, {
        type:"wishlist",
        product: {id, name, price, image}
      });

      if (!allowed) return;

      toggleWishlist({id, name, price, image})
    }}>
      <FaHeart />
    </div>

    {/* CLICKABLE IMAGE */}
    <Link to={`/product/${id}`} className="card-link">
      <div className="product-img">
        <img src={image} alt={name} loading="lazy" />
      </div>
    </Link>

    {/* Info */}
    <div className="product-info">

      {/* CLICKABLE TITLE */}
      <Link to={`/product/${id}`} className="card-link">
        <h3>{name}</h3>
      </Link>

      <div className="rating">
        {[...Array(rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      <p className="price">₹{price}</p>

      {/* ADD TO CART */}
      <button
      className="cart-btn"
      onClick={(e) => {
        e.stopPropagation();

        const allowed = requireLogin(navigate, {
          type:"cart",
          product: { id, name, price, image, qty:1 }
        });

        if (!allowed) return;
        
        addToCart({id, name, price, image, qty:1});
      }}>
        <FaShoppingCart /> Add to Cart
      </button>
    </div>
  </div>
);
}