import { useEffect, useState, useContext } from 'react';
import { Link, useParams } from 'react-router-dom';
import CartContext from '../context/CartContext';
import { getFoodById } from '../api/foodApi';

function FoodDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadedId, setLoadedId] = useState('');
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    getFoodById(id).then(data => { if (active) { setFood(data); setLoadedId(id); setError(''); } })
      .catch(err => { if (active) { setError(err.message); setLoadedId(id); } })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);
  if (loading || loadedId !== id) return <main className="page-container"><p>Loading food details...</p></main>;
  if (error || !food) return <main className="page-container"><h1>Food not found</h1><p>{error}</p><Link to="/menu">Back to Menu</Link></main>;
  return <main className="food-details-page"><div className="food-details-container">
    <div>{food.image ? <img src={food.image} alt={food.name} /> : <div className="food-image-placeholder large">🍽️</div>}</div>
    <div className="food-details-info"><Link to="/menu">← Back to Menu</Link><p className="food-category">{food.category}</p><h1>{food.name}</h1><p className="food-description">{food.description}</p><h2>₹{food.price}</h2><p>{food.available ? 'Available now' : 'Currently unavailable'}</p><button className="primary-button" disabled={!food.available} onClick={() => addToCart(food)}>Add to Cart</button></div>
  </div></main>;
}
export default FoodDetails;
