import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createFood, getFoodById, updateFood } from '../api/foodApi';
const initial = { name: '', price: '', category: 'Burger', description: '', image: '', available: true };
function FoodForm() {
  const { id } = useParams(); const editing = Boolean(id); const navigate = useNavigate();
  const [form, setForm] = useState(initial); const [loading, setLoading] = useState(editing); const [saving, setSaving] = useState(false); const [error, setError] = useState('');
  useEffect(() => { if (!editing) return; getFoodById(id).then(food => setForm({ name: food.name, price: String(food.price), category: food.category, description: food.description || '', image: food.image || '', available: food.available })).catch(e => setError(e.message)).finally(() => setLoading(false)); }, [id, editing]);
  const change = e => { const { name, value, type, checked } = e.target; setForm(current => ({ ...current, [name]: type === 'checkbox' ? checked : value })); };
  const submit = async e => { e.preventDefault(); setError(''); if (!form.name.trim() || form.price === '' || Number(form.price) < 0 || !Number.isFinite(Number(form.price))) { setError('Enter a food name and a valid non-negative price.'); return; } setSaving(true); try { const payload = { ...form, name: form.name.trim(), price: Number(form.price), description: form.description.trim(), image: form.image.trim() }; if (editing) await updateFood(id, payload); else await createFood(payload); navigate('/admin/foods'); } catch (err) { setError(err.message); } finally { setSaving(false); } };
  if (loading) return <p>Loading food...</p>;
  return <section><div className="admin-page-header"><div><p className="section-label">MENU MANAGEMENT</p><h1>{editing ? 'Edit Food' : 'Add Food'}</h1><p>Food images can be added with a public image URL.</p></div></div><form className="admin-form" onSubmit={submit}>
    <label>Food name<input name="name" value={form.name} onChange={change} required maxLength="100" placeholder="e.g. Classic Chicken Burger" /></label>
    <div className="admin-form-grid"><label>Price (₹)<input name="price" type="number" min="0" step="0.01" value={form.price} onChange={change} required /></label><label>Category<select name="category" value={form.category} onChange={change}>{['Burger', 'Pizza', 'Biryani', 'Starters', 'Snacks', 'Drinks', 'Dessert', 'Other'].map(c => <option key={c}>{c}</option>)}</select></label></div>
    <label>Description<textarea name="description" value={form.description} onChange={change} rows="4" placeholder="Describe this food item" /></label>
    <label>Image URL<input name="image" type="url" value={form.image} onChange={change} placeholder="https://example.com/food.jpg" /></label>
    {form.image && <img className="form-image-preview" src={form.image} alt="Food preview" onError={e => { e.currentTarget.style.display = 'none'; }} />}
    <label className="checkbox-label"><input name="available" type="checkbox" checked={form.available} onChange={change} /> Available for ordering</label>
    {error && <p className="form-error">{error}</p>}<div className="form-actions"><Link className="btn btn-secondary" to="/admin/foods">Cancel</Link><button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editing ? 'Save Changes' : 'Create Food'}</button></div>
  </form></section>;
}
export default FoodForm;
