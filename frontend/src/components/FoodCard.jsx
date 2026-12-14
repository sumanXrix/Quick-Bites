import { Link } from 'react-router-dom';
import { useContext } from 'react';
import CartContext from '../context/CartContext';

function FoodCard({ food }) {
  const { addToCart } = useContext(CartContext);
  return <article className="food-card">
    {food.image ? <img src={food.image} alt={food.name} loading="lazy" onError={e => { e.currentTarget.style.display = 'none'; }} /> : <div className="food-image-placeholder">🍽️</div>}
    <div className="food-card-content">
      <span className="food-category-tag">{food.category}</span>
      <h3>{food.name}</h3>
      <p>{food.description}</p>
      <strong>₹{food.price}</strong>
      <div className="food-card-actions">
        <button onClick={() => addToCart(food)} disabled={food.available === false}>Add to Cart</button>
        <Link to={`/food/${food._id}`} className="details-link">View Details</Link>
      </div>
    </div>
  </article>;
}
export default FoodCard;
