import { Link, NavLink } from 'react-router-dom';
import { useContext } from 'react';
import CartContext from '../context/CartContext';
import { useAuth } from '../context/useAuth';
function Navbar() {
  const { cart } = useContext(CartContext); const { user, logout } = useAuth();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  return <header className="navbar"><div className="navbar-container">
    <Link to="/" className="navbar-logo"><span className="navbar-logo-icon">🍔</span><span>Quick Bites</span></Link>
    <nav className="navbar-links"><NavLink to="/">Home</NavLink><NavLink to="/menu">Menu</NavLink>{user && <NavLink to="/orders">Orders</NavLink>}<NavLink to="/cart">Cart ({cartCount})</NavLink>
      {user ? <><NavLink to="/profile">{user.name.split(' ')[0]}</NavLink>{user.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}<button className="nav-logout" onClick={logout}>Logout</button></> : <><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></>}
    </nav>
  </div></header>;
}
export default Navbar;
