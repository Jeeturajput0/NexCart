import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getFromStorage, removeFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const AuthContext = createContext();
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(() => getFromStorage(STORAGE_KEYS.AUTH, { isAuthenticated: false, user: null }));
  useEffect(() => { saveToStorage(STORAGE_KEYS.AUTH, session); }, [session]);
  const authenticate = (data) => {
    const user = { id: data._id, name: data.name, email: data.email, avatar: data.name.slice(0, 2).toUpperCase() };
    setSession({ isAuthenticated: true, user, token: data.token });
    return user;
  };
  const request = async (path, body) => {
    const response = await fetch(`${API_URL}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await response.json();
    if (!response.ok) throw data;
    return data;
  };
  const login = async (credentials) => {
    const user = authenticate(await request('/auth/login', credentials));
    toast.success('Signed in successfully');
    return user;
  };
  const register = async (details) => {
    const user = authenticate(await request('/auth/register', details));
    toast.success('Account created successfully');
    return user;
  };
  const logout = () => { setSession({ isAuthenticated: false, user: null }); removeFromStorage(STORAGE_KEYS.AUTH); toast('Signed out'); };
  const value = useMemo(() => ({ user: session.user, isAuthenticated: session.isAuthenticated, login, register, logout }), [session]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
