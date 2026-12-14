import { useEffect, useState } from 'react';
import AuthContext from './authContextValue';
import { getCurrentUser, loginUser, registerUser } from '../api/authApi';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(() => Boolean(localStorage.getItem('qb_token')));

  useEffect(() => {
    if (!localStorage.getItem('qb_token')) return;
    getCurrentUser().then(data => setUser(data.user)).catch(() => {
      localStorage.removeItem('qb_token');
      localStorage.removeItem('qb_user');
    }).finally(() => setChecking(false));
  }, []);

  const saveSession = (data) => {
    localStorage.setItem('qb_token', data.token);
    localStorage.setItem('qb_user', JSON.stringify(data.user));
    setUser(data.user);
  };
  const login = async (credentials) => saveSession(await loginUser(credentials));
  const register = async (details) => saveSession(await registerUser(details));
  const logout = () => {
    localStorage.removeItem('qb_token');
    localStorage.removeItem('qb_user');
    setUser(null);
  };

  const value = { user, checking, login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
