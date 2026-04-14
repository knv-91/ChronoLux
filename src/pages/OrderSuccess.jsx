import { useNavigate, useLocation } from "react-router-dom";
import "./orderSuccess.css";

export default function OrderSuccess() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const order = state?.order;

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>Payment Confirmed</h1>
        <p>
          Your luxury timepiece order has been placed successfully.
        </p>

        <div className="success-details">
          <p><strong>Order ID:</strong> #{order?.id}</p>
          <p><strong>Total Paid:</strong> ₹{order?.total}</p>
          <p><strong>Status:</strong> {order?.status}</p>
          <p><strong>Estimated Delivery:</strong> 3–5 business days</p>
        </div>

        <div className="success-actions">
          <button onClick={() => navigate("/profile")}>
            View Orders
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/watches")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}