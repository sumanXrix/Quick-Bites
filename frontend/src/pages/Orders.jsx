import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMyOrders } from '../api/orderApi';
function Orders() {
  const [orders, setOrders] = useState([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true);
  useEffect(() => { getMyOrders().then(setOrders).catch(e => setError(e.message)).finally(() => setLoading(false)); }, []);
  return <main className="page-container"><div className="section-heading"><p className="section-label">Your account</p><h1>My Orders</h1></div>
    {loading && <p>Loading orders...</p>}{error && <div className="form-error">{error} — <Link to="/login">Log in</Link></div>}
    {!loading && !error && orders.length === 0 && <div className="empty-state"><h2>No orders yet</h2><Link className="btn btn-primary" to="/menu">Browse Menu</Link></div>}
    <div className="orders-list">{orders.map(order => <article className="order-card" key={order._id}><div className="order-card-head"><strong>Order #{order._id.slice(-7).toUpperCase()}</strong><span className="status-pill">{order.status}</span></div><p>{new Date(order.createdAt).toLocaleString()}</p>{order.items.map((item, index) => <p key={`${order._id}-${index}`}>{item.quantity} × {item.name} — ₹{item.price * item.quantity}</p>)}<strong>Total: ₹{order.total}</strong></article>)}</div>
  </main>;
}
export default Orders;
