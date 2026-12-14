import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAdminFoods } from '../api/foodApi';
import { getAllOrders } from '../api/orderApi';
function AdminDashboard() {
  const [foods, setFoods] = useState([]); const [orders, setOrders] = useState([]); const [error, setError] = useState('');
  useEffect(() => { Promise.all([getAdminFoods(), getAllOrders()]).then(([f, o]) => { setFoods(f); setOrders(o); }).catch(e => setError(e.message)); }, []);
  return <section><div className="admin-page-header"><div><p className="section-label">OVERVIEW</p><h1>Dashboard</h1><p>Welcome to your Quick Bites store management.</p></div><Link className="btn btn-primary" to="/admin/foods/new">+ Add Food</Link></div>{error && <p className="form-error">{error}</p>}<div className="admin-stats"><article><span>Total menu items</span><strong>{foods.length}</strong></article><article><span>Total orders</span><strong>{orders.length}</strong></article><article><span>Pending orders</span><strong>{orders.filter(o => o.status === 'Placed' || o.status === 'Preparing').length}</strong></article><article><span>Delivered orders</span><strong>{orders.filter(o => o.status === 'Delivered').length}</strong></article></div><div className="admin-quick-links"><Link to="/admin/foods">Manage food menu →</Link><Link to="/admin/orders">Review customer orders →</Link></div></section>;
}
export default AdminDashboard;
