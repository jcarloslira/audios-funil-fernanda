import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUser } from '../data/mock';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('chatbotify_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login - in production would call API
    if (email && password) {
      const userData = { ...mockUser, email };
      setUser(userData);
      localStorage.setItem('chatbotify_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: 'Credenciais inválidas' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('chatbotify_user');
  };

  const signup = async (name, email, password) => {
    // Mock signup
    if (name && email && password) {
      const userData = { ...mockUser, name, email };
      setUser(userData);
      localStorage.setItem('chatbotify_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, error: 'Dados inválidos' };
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
