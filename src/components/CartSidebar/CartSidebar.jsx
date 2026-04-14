import { useCart } from "../../context/CartContext";
import { FaTimes, FaTrash } from "react-icons/fa";
import "./cartSidebar.css";
import { Navigate, useNavigate } from "react-router-dom";

export default function CartSidebar() {

  const { cart, isOpen, setIsOpen, updateQty, removeItem, total } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={() => setIsOpen(false)}>

      <div
        className="premium-cart"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div className="cart-header">
          <h3>Your Cart</h3>
          <FaTimes className="close-icon" onClick={() => setIsOpen(false)} />
        </div>

        {/* Items */}
        <div className="cart-body">

          {cart.length === 0 && (
            <div className="empty">
              <p>Your cart is empty</p>
              <span>Add a luxury timepiece to begin.</span>
            </div>
          )}

          {cart.map(item => (
            <div key={item.id} className="cart-item">

              <div className="thumb">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="item-details">
                <h4>{item.name}</h4>
                <p className="price">₹{item.price.toLocaleString()}</p>

                <div className="qty-controls">
                  <button onClick={() => updateQty(item.id, -1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)}>+</button>
                </div>

                <p className="subtotal">
                  Subtotal: ₹{(item.price * item.qty).toLocaleString()}
                </p>
              </div>

              <FaTrash
                className="remove-icon"
                onClick={() => removeItem(item.id)}
              />

            </div>
          ))}

        </div>

        {/* Footer */}
        <div className="cart-footer">
          <div className="total-row">
            <span>Total</span>
            <h3>₹{total.toLocaleString()}</h3>
          </div>

          <button className="checkout-btn" onClick={() => { setIsOpen(false); setTimeout(() => { navigate("/checkout"); }, 300); }}>
            Checkout
          </button>
        </div>

      </div>
    </div>
  );
}