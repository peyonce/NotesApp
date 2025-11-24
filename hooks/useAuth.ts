import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  email: string;
  password: string;
  username: string;
  createdAt: string;
}

interface AuthResult {
  success: boolean;
  error?: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async (): Promise<void> => {
    try {
      const userData = await AsyncStorage.getItem('currentUser');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<AuthResult> => {
    try {
      const usersJSON = await AsyncStorage.getItem('users');
      const users: User[] = usersJSON ? JSON.parse(usersJSON) : [];
      
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        await AsyncStorage.setItem('currentUser', JSON.stringify(user));
        setUser(user);
        return { success: true };
      }
      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      return { success: false, error: 'Login failed' };
    }
  };

  const register = async (userData: Omit<User, 'id' | 'createdAt'>): Promise<AuthResult> => {
    try {
      const usersJSON = await AsyncStorage.getItem('users');
      const users: User[] = usersJSON ? JSON.parse(usersJSON) : [];
      
      // Check if user already exists
      if (users.find(u => u.email === userData.email)) {
        return { success: false, error: 'User already exists' };
      }

      const newUser: User = {
        id: Date.now().toString(),
        ...userData,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      await AsyncStorage.setItem('users', JSON.stringify(users));
      await AsyncStorage.setItem('currentUser', JSON.stringify(newUser));
      setUser(newUser);

      return { success: true };
    } catch (error) {
      return { success: false, error: 'Registration failed' };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await AsyncStorage.removeItem('currentUser');
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateProfile = async (updatedData: Partial<User>): Promise<AuthResult> => {
    try {
      if (!user) return { success: false, error: 'No user logged in' };

      const usersJSON = await AsyncStorage.getItem('users');
      const users: User[] = usersJSON ? JSON.parse(usersJSON) : [];
      
      const updatedUsers = users.map(u => 
        u.id === user.id ? { ...u, ...updatedData } : u
      );
      
      await AsyncStorage.setItem('users', JSON.stringify(updatedUsers));
      const updatedUser = { ...user, ...updatedData };
      await AsyncStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: 'Update failed' };
    }
  };

  return {
    user,
    isLoading,
    login,
    register,
    logout,
    updateProfile
  };
}
