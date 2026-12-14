import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const handleSubmit = async event => {
    event.preventDefault(); setError(''); setLoading(true);
    try { await login({ email, password }); navigate('/'); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };
  return <main className="auth-page"><div className="auth-container"><h1>Welcome Back</h1><p>Log in to your Quick Bites account.</p><form onSubmit={handleSubmit}>
    <label htmlFor="email">Email</label><input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" />
    <label htmlFor="password">Password</label><input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password" />
    {error && <p className="form-error">{error}</p>}<button type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
  </form><p className="auth-switch">New to Quick Bites? <Link to="/register">Create an account</Link></p></div></main>;
}
export default Login;
