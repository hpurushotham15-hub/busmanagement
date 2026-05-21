import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('bus_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('bus_token'));

  useEffect(() => {
    if (token) {
      api.defaults.headers.common.Authorization = `Bearer ${token}`;
      localStorage.setItem('bus_token', token);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('bus_user', JSON.stringify(user));
    }
  }, [user]);

  const login = async (email, password, role) => {
    const response = await api.post('/auth/login', { email, password, role });
    const receivedToken = response.data.token;
    api.defaults.headers.common.Authorization = `Bearer ${receivedToken}`;
    setToken(receivedToken);
    setUser(response.data.user);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('bus_token');
    localStorage.removeItem('bus_user');
    delete api.defaults.headers.common.Authorization;
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
