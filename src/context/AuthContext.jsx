import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = 'eduadapt_auth_user';

const defaultDemoUser = {
  name: 'Vyoma Patel',
  email: 'vyoma@eduadapt.ai',
  role: 'B.Tech CSE Student',
  goal: 'Master Core CS & Full-Stack AI',
  isAuthenticated: false,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback to default
    }
    return defaultDemoUser;
  });

  useEffect(() => {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  const login = ({ email, name }) => {
    const cleanName =
      name?.trim() ||
      (email && email !== 'vyoma@eduadapt.ai'
        ? email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
        : user.name || 'Vyoma Patel');

    setUser((prev) => ({
      ...prev,
      name: cleanName,
      email: email || prev.email,
      isAuthenticated: true,
    }));
  };

  const signup = ({ name, email }) => {
    setUser((prev) => ({
      ...prev,
      name: name?.trim() || 'Student',
      email: email || 'student@eduadapt.ai',
      isAuthenticated: true,
    }));
  };

  const updateProfile = (updates) => {
    setUser((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const logout = () => {
    setUser((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
