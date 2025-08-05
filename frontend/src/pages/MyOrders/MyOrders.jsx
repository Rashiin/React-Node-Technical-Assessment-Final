import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import { StoreContext } from './../../components/context/StoreContext';
import axios from 'axios';
import { assets } from './../../assets/assets';

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        `${url}/api/order/userorders`,
        {},
        { headers: { token } }
      );
      setOrders(response.data.data || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="my-orders">
      <h2>My Orders</h2>

      {loading ? (
        <p className="loading">Loading your orders...</p>
      ) : orders.length === 0 ? (
        <p className="no-orders">You have no orders yet.</p>
      ) : (
        <div className="container">
          {orders.map((order, index) => (
            <div key={index} className="my-orders-order">
              <img src={assets.parcel_icon} alt="parcel" />
              
              {/* Items */}
              <p className="order-items">
                {order.items.map((item, idx) => (
                  <span key={idx}>
                    {item.name} × {item.quantity}
                    {idx < order.items.length - 1 && ", "}
                  </span>
                ))}
              </p>

              {/* Amount */}
              <p className="order-amount">${order.amount}.00</p>

              {/* Item count */}
              <p>Items: {order.items.length}</p>

              {/* Status */}
              <p className={`status ${order.status.toLowerCase()}`}>
                <span>&#x25cf;</span> <b>{order.status}</b>
              </p>

              {/* Refresh Button */}
              <button onClick={fetchOrders}>Refresh</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
