import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteFood, getAdminFoods } from '../api/foodApi';
function AdminFoods() {
  const [foods, setFoods] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const load = () => getAdminFoods().then(setFoods).catch(e => setError(e.message)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);
  const remove = async food => { if (!window.confirm(`Delete ${food.name}?`)) return; try { await deleteFood(food._id); setFoods(current => current.filter(item => item._id !== food._id)); } catch (e) { setError(e.message); } };
  return <section><div className="admin-page-header"><div><p className="section-label">MENU MANAGEMENT</p><h1>Foods</h1><p>Add, update or remove menu items.</p></div><Link className="btn btn-primary" to="/admin/foods/new">+ Add Food</Link></div>{error && <p className="form-error">{error}</p>}{loading ? <p>Loading menu...</p> : <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Food</th><th>Category</th><th>Price</th><th>Availability</th><th>Actions</th></tr></thead><tbody>{foods.map(food => <tr key={food._id}><td><div className="admin-food-cell">{food.image ? <img src={food.image} alt="" /> : <span>🍽️</span>}<div><strong>{food.name}</strong><small>{food.description}</small></div></div></td><td>{food.category}</td><td>₹{food.price}</td><td><span className={`status-pill ${food.available ? 'available' : 'unavailable'}`}>{food.available ? 'Available' : 'Unavailable'}</span></td><td><div className="admin-actions"><Link to={`/admin/foods/${food._id}/edit`}>Edit</Link><button onClick={() => remove(food)}>Delete</button></div></td></tr>)}</tbody></table>{foods.length === 0 && <p className="empty-state">No foods yet. Add your first menu item.</p>}</div>}</section>;
}
export default AdminFoods;
