import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./checkout.css";

export default function Checkout() {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    if(!window.paypal){
      console.log("Paypal SDK not loaded!");
      return;
    }

    const container = document.getElementById("paypal-button-container");
    if(!container) return;

    if (container.hasChildNodes()) return;

    window.paypal.Buttons({
      createOrder: async () => {
        const {data} = await axios.post(
          "http://localhost:5000/api/paypal/create-order",
          {total}
        );

        return data.id;
      },

      onApprove: async(data) => {
        await axios.post(
          `http://localhost:5000/api/paypal/capture-order/${data.orderID}`
        );

        const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

        const newOrder = {
          id:Date.now(),
          items:cart,
          shipping:form,
          total,
          date:new Date().toLocaleDateString(),
          status:"Paid with Paypal"
        };

        localStorage.setItem(
          "orders",
          JSON.stringify([newOrder, ...existingOrders])
        );

        setCart([]);
        alert("Paypal payment successful!");
        navigate("/order-success",{
          state:{order:newOrder}
        });
      }
    }).render("#paypal-button-container");
  }), [];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
  const existingOrders =
    JSON.parse(localStorage.getItem("orders")) || [];

  const newOrder = {
    id: Date.now(),
    items: cart,
    shipping: form,
    total,
    date: new Date().toLocaleDateString(),
    status: "Processing"
  };

  localStorage.setItem(
    "orders",
    JSON.stringify([newOrder, ...existingOrders])
  );

  setCart([]);
  alert("Order placed successfully!");
  navigate("/profile");
};

  return (
    <div className="checkout-page">

      <div className="checkout-left">
        <h2>Shipping Details</h2>

        <input
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />

        <input
          name="city"
          placeholder="City"
          onChange={handleChange}
        />

        <input
          name="pincode"
          placeholder="Pincode"
          onChange={handleChange}
        />
      </div>

      <div className="checkout-right">
        <h2>Order Summary</h2>

        {cart.map((item) => (
          <div key={item.id} className="summary-item">
            <span>{item.name}</span>
            <span>₹{item.price}</span>
          </div>
        ))}

        <div className="summary-total">
          <strong>Total</strong>
          <strong>₹{total}</strong>
        </div>

        <button className="place-order-btn" onClick={placeOrder}>
          Place Order
        </button>

        <div id="paypal-button-container"></div>
      </div>

    </div>
  );
}