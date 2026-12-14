import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Register() {
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const { register } = useAuth(); const navigate = useNavigate();
  const handleSubmit = async event => {
    event.preventDefault(); setError(''); setLoading(true);
    try { await register({ name, email, password }); navigate('/'); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };
  return <main className="auth-page"><div className="auth-container"><h1>Create Account</h1><p>Join Quick Bites today.</p><form onSubmit={handleSubmit}>
    <label htmlFor="name">Name</label><input id="name" value={name} onChange={e => setName(e.target.value)} required autoComplete="name" />
    <label htmlFor="email">Email</label><input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
    <label htmlFor="password">Password</label><input id="password" type="password" minLength="6" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="new-password" />
    {error && <p className="form-error">{error}</p>}<button type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Register'}</button>
  </form><p className="auth-switch">Already registered? <Link to="/login">Login</Link></p></div></main>;
}
export default Register;
