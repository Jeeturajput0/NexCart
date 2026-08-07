import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { getFromStorage, removeFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/localStorage';

const AuthContext = createContext();
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const defaultUsers = {
  admin: {
    id: 'admin-001',
    name: 'Ava Martinez',
    email: 'admin@ekshop.com',
    avatar: 'AM',
    role: 'admin',
    roles: ['admin'],
    joined: '2026-01-02T10:00:00.000Z',
  },
  vendor: {
    id: 'vendor-001',
    name: 'Liam Carter',
    email: 'vendor@ekshop.com',
    avatar: 'LC',
    role: 'vendor',
    roles: ['vendor'],
    joined: '2026-02-14T10:00:00.000Z',
  },
  customer: {
    id: 'customer-001',
    name: 'Sophia Brown',
    email: 'customer@ekshop.com',
    avatar: 'SB',
    role: 'customer',
    roles: ['customer'],
    joined: '2026-03-08T10:00:00.000Z',
  },
};

export const roleLabels = {
  admin: 'Admin',
  vendor: 'Vendor',
  customer: 'Customer',
};

const getStoredSession = () => {
  const authSession = getFromStorage(STORAGE_KEYS.AUTH, null);
  const legacyUser = getFromStorage(STORAGE_KEYS.USER, null);

  if (authSession?.user) {
    return authSession;
  }

  if (legacyUser) {
    return {
      isAuthenticated: true,
      user: {
        ...legacyUser,
        id: legacyUser.id ?? 'legacy-user',
        role: legacyUser.role ?? 'customer',
        roles: legacyUser.roles ?? [legacyUser.role ?? 'customer'],
      },
    };
  }

  return { isAuthenticated: false, user: null };
};

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(getStoredSession);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.AUTH, session);
    if (session.user) {
      saveToStorage(STORAGE_KEYS.USER, session.user);
      saveToStorage(
        STORAGE_KEYS.DASHBOARD_ROLE,
        session.user.role ?? session.user.roles?.[0] ?? 'customer',
      );
    }
  }, [session]);

  const login = async ({ email, password }) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw data;

    const user = { id: data._id, name: data.name, email: data.email, role: data.role, roles: [data.role], avatar: data.name.slice(0, 2).toUpperCase() };
    setSession({ isAuthenticated: true, user, token: data.token });
    toast.success(`Signed in as ${roleLabels[user.role]}`, {
      style: { borderRadius: '16px' },
    });
    return user;
  };

  const register = async ({ name, email, password, role }) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password, role }),
    });
    const data = await response.json();
    if (!response.ok) throw data;
    const user = { id: data._id, name: data.name, email: data.email, role: data.role, roles: [data.role], avatar: data.name.slice(0, 2).toUpperCase() };
    setSession({ isAuthenticated: true, user, token: data.token });
    toast.success('Account created successfully', { style: { borderRadius: '16px' } });
    return user;
  };

  const logout = () => {
    setSession({ isAuthenticated: false, user: null });
    removeFromStorage(STORAGE_KEYS.AUTH);
    removeFromStorage(STORAGE_KEYS.USER);
    removeFromStorage(STORAGE_KEYS.DASHBOARD_ROLE);
    toast('Signed out', { style: { borderRadius: '16px' } });
  };

  const switchRole = (role) => {
    setSession((current) => {
      if (!current.user) return current;
      const roles = current.user.roles?.length ? current.user.roles : [current.user.role];
      const nextRole = roles.includes(role) ? role : current.user.role;
      return {
        ...current,
        user: { ...current.user, role: nextRole },
      };
    });
  };

  const value = useMemo(
    () => ({
      user: session.user,
      isAuthenticated: session.isAuthenticated,
      login,
      register,
      logout,
      switchRole,
      demoUsers: defaultUsers,
    }),
    [session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
