import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import CartContext from '../context/CartContext';
import { useAuth } from '../context/useAuth';
import { placeOrder } from '../api/orderApi';

function CartPage() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useContext(CartContext);
  const { user } = useAuth();
  const [address, setAddress] = useState(''); const [phone, setPhone] = useState('');
  const [error, setError] = useState(''); const [success, setSuccess] = useState(''); const [loading, setLoading] = useState(false);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const submitOrder = async event => {
    event.preventDefault(); setError(''); setSuccess(''); setLoading(true);
    try {
      const result = await placeOrder({ items: cart.map(item => ({ foodId: item._id, quantity: item.quantity })), deliveryAddress: address, phone });
      clearCart(); setSuccess(`Order ${result.order._id} placed successfully.`); setAddress(''); setPhone('');
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };
  return <main className="page-container cart-page"><div className="section-heading"><p className="section-label">Your Order</p><h1>Shopping Cart</h1></div>
    {cart.length === 0 ? <div className="empty-state"><h2>Your cart is empty</h2><p>Find something delicious on our menu.</p><Link className="btn btn-primary" to="/menu">Explore Menu</Link></div> : <>
      <div className="cart-container">{cart.map(item => { const id = item._id || item.id; return <div className="cart-item" key={id}>
        <div className="cart-item-info">{item.image ? <img className="cart-thumb" src={item.image} alt="" /> : <span className="cart-item-image">🍽️</span>}<div><h3>{item.name}</h3><p>₹{item.price}</p></div></div>
        <div className="quantity-controls"><button onClick={() => decreaseQuantity(id)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => increaseQuantity(id)} aria-label="Increase quantity">+</button></div>
        <strong>₹{item.price * item.quantity}</strong><button className="remove-button" onClick={() => removeFromCart(id)}>Remove</button>
      </div>; })}</div>
      <div className="cart-total"><h2>Total: ₹{total}</h2></div>
      {!user ? <div className="checkout-panel"><p>Please <Link to="/login">log in</Link> to place your order.</p></div> : <form className="checkout-panel" onSubmit={submitOrder}><h2>Delivery Details</h2><label htmlFor="address">Delivery address</label><textarea id="address" value={address} onChange={e => setAddress(e.target.value)} required rows="3" placeholder="House number, street, area, city, PIN" /><label htmlFor="phone">Phone number</label><input id="phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} required pattern="[0-9+() -]{8,18}" placeholder="Your contact number" /><p>Payment method: Cash on Delivery</p>{error && <p className="form-error">{error}</p>}{success && <p className="form-success">{success}</p>}<button className="primary-button" disabled={loading}>{loading ? 'Placing order...' : 'Place Order'}</button></form>}
    </>}
  </main>;
}
export default CartPage;
