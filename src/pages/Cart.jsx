import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import "./cart.css";

export default function Cart(){

  // Temporary cart data (later connect globally)
  const [cartItems,setCartItems] = useState([
    {
      id:1,
      name:"Fossil Neutra Gold-Tone Stainless Steel Watch",
      price:14495,
      image:"https://fossil.scene7.com/is/image/FossilPartners/FS6164_main?$sfcc_fos_hi-res$",
      qty:1
    },
    {
      id:7,
      name:"Rado Captain Cook High-Tech Ceramic Watch",
      price:641200,
      image:"https://www.rado.com/media/catalog/product/c/a/captaincook_r32189313_sld_web_1.png",
      qty:1
    }
  ]);

  // Increase / Decrease quantity
  const updateQty = (id,amount)=>{
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, qty: Math.max(1,item.qty + amount) }
          : item
      )
    );
  };

  // Remove item
  const removeItem = (id)=>{
    setCartItems(items => items.filter(item => item.id !== id));
  };

  // Total price
  const total = cartItems.reduce(
    (sum,item)=> sum + item.price * item.qty,
    0
  );

  return(
    <div className="cart-page">

      <h2>Your Cart</h2>

      <div className="cart-container">

        {/* LEFT SIDE - Items */}
        <div className="cart-items">

          {cartItems.length===0 && <p>Your cart is empty.</p>}

          {cartItems.map(item=>(
            <div key={item.id} className="cart-item">

              <img src={item.image} alt={item.name}/>

              <div className="cart-info">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>

                <div className="qty-controls">
                  <button onClick={()=>updateQty(item.id,-1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={()=>updateQty(item.id,1)}>+</button>
                </div>
              </div>

              <button
                className="remove"
                onClick={()=>removeItem(item.id)}
              >
                <FaTrash/>
              </button>

            </div>
          ))}

        </div>

        {/* RIGHT SIDE - Summary */}
        <div className="cart-summary">

          <h3>Order Summary</h3>

          <p>Total Items: {cartItems.length}</p>
          <h2>₹{total.toLocaleString()}</h2>

          <button className="checkout">
            Proceed to Checkout
          </button>

        </div>

      </div>

    </div>
  );
}