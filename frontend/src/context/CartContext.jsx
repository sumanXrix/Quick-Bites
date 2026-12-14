import { createContext, useEffect, useState } from 'react';
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { const saved = JSON.parse(localStorage.getItem('qb_cart') || '[]'); return Array.isArray(saved) ? saved.filter(item => item && item._id) : []; }
    catch { return []; }
  });
  useEffect(() => localStorage.setItem('qb_cart', JSON.stringify(cart)), [cart]);

  const getId = (item) => item._id || item.id;
  const addToCart = (food) => setCart(current => {
    const existing = current.find(item => getId(item) === getId(food));
    return existing
      ? current.map(item => getId(item) === getId(food) ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...food, quantity: 1 }];
  });
  const increaseQuantity = (id) => setCart(current => current.map(item => getId(item) === id ? { ...item, quantity: item.quantity + 1 } : item));
  const decreaseQuantity = (id) => setCart(current => current.map(item => getId(item) === id ? { ...item, quantity: item.quantity - 1 } : item).filter(item => item.quantity > 0));
  const removeFromCart = (id) => setCart(current => current.filter(item => getId(item) !== id));
  const clearCart = () => setCart([]);

  return <CartContext.Provider value={{ cart, addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart }}>{children}</CartContext.Provider>;
}
export default CartContext;
