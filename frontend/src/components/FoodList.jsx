import { useEffect, useState } from 'react';
import FoodCard from './FoodCard';
import { getFoods } from '../api/foodApi';

function FoodList({ search, selectedCategory }) {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getFoods().then(data => { if (active) setFoods(data); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filteredFoods = foods.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || food.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return <section id="menu" className="foods">
    <div className="section-heading"><p className="section-label">Our Menu</p><h2>Popular Foods</h2><p>Freshly prepared meals made for you.</p></div>
    {loading && <p className="notice">Loading delicious food...</p>}
    {error && <div className="notice error">{error}. Please check that the backend and database are running.</div>}
    {!loading && !error && filteredFoods.length === 0 && <div className="no-foods"><h3>No food found</h3><p>Try another search or category.</p></div>}
    {!loading && !error && <div className="food-container">{filteredFoods.map(food => <FoodCard key={food._id} food={food} />)}</div>}
  </section>;
}
export default FoodList;
