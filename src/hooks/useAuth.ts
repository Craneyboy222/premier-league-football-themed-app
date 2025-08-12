import { useState, useEffect } from 'react';
import { useApi } from './useApi';

interface User {
  id: number;
  username: string;
  email: string;
  favorite_team: number;
}

interface UseAuth {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuth = (): UseAuth => {
  const [user, setUser] = useState<User | null>(null);
  const { get, post } = useApi();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (username: string, password: string) => {
    try {
      const response = await post('/api/v1/users/login', { username, password });
      setUser(response.data);
      localStorage.setItem('user', JSON.stringify(response.data));
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return { user, login, logout };
};