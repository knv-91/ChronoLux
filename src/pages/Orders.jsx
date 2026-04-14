import "./orders.css";

export default function Orders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No orders yet 🕰️</h2>
          <p>Your luxury purchases will appear here.</p>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              <h3>Order #{order.id}</h3>
              <span>{order.status}</span>
            </div>

            <p><strong>Date:</strong> {order.date}</p>
            <p><strong>Total:</strong> ₹{order.total}</p>

            <div className="order-items">
              {order.items.map((item) => (
                <p key={item.id}>
                  {item.name} × {item.qty}
                </p>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}