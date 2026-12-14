import { useEffect, useState } from 'react';
import { getAllOrders, updateOrderStatus } from '../api/orderApi';
function AdminOrders() {
  const [orders, setOrders] = useState([]); const [error, setError] = useState('');
  const load = () => getAllOrders().then(setOrders).catch(e => setError(e.message));
  useEffect(() => { load(); }, []);
  const changeStatus = async (id, status) => { try { const updated = await updateOrderStatus(id, status); setOrders(current => current.map(o => o._id === id ? { ...o, status: updated.status } : o)); } catch (e) { setError(e.message); } };
  return <section><div className="admin-page-header"><div><p className="section-label">FULFILMENT</p><h1>Customer Orders</h1><p>Review orders and update their delivery status.</p></div></div>{error && <p className="form-error">{error}</p>}<div className="admin-order-list">{orders.map(order => <article className="admin-order-card" key={order._id}><div><strong>#{order._id.slice(-7).toUpperCase()} · {order.user?.name || 'Customer'}</strong><p>{order.user?.email} · {new Date(order.createdAt).toLocaleString()}</p></div><div>{order.items.map((item, i) => <p key={i}>{item.quantity} × {item.name}</p>)}<strong>Total ₹{order.total}</strong></div><div><p>{order.deliveryAddress}</p><p>{order.phone}</p><select value={order.status} onChange={e => changeStatus(order._id, e.target.value)}>{['Placed', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled'].map(s => <option key={s}>{s}</option>)}</select></div></article>)}{orders.length === 0 && <p className="empty-state">No orders have been placed yet.</p>}</div></section>;
}
export default AdminOrders;
