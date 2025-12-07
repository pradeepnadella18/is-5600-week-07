import React, { useEffect, useState } from "react";
import { BASE_URL } from "../config";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${BASE_URL}/orders`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <div className="pa4">Loading orders...</div>;

  if (orders.length === 0)
    return <div className="pa4">No orders yet.</div>;

  return (
    <div className="pa4">
      <h1>Your Orders</h1>
      {orders.map((order) => (
        <div key={order.id} className="ba b--black-10 pa3 mv2">
          <div>Order ID: {order.id}</div>
          <div>Date: {order.createdAt}</div>

          <ul>
            {order.items.map((item) => (
              <li key={item.id}>
                {item.name} x {item.quantity} (${item.price})
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Orders;
