import { Link, NavLink, Outlet } from 'react-router-dom';
function AdminLayout() {
  return <div className="admin-layout"><aside className="admin-sidebar"><Link to="/admin" className="admin-brand">🍔 Quick Bites <small>ADMIN PANEL</small></Link><nav><NavLink end to="/admin">Dashboard</NavLink><NavLink to="/admin/foods">Manage Foods</NavLink><NavLink to="/admin/foods/new">Add Food</NavLink><NavLink to="/admin/orders">Orders</NavLink></nav><Link className="admin-back" to="/">← Back to website</Link></aside><main className="admin-content"><Outlet /></main></div>;
}
export default AdminLayout;
