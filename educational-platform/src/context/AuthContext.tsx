import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, LoginCredentials, RegisterData } from '../types';
import type { STORAGE_KEYS, MOCK_USERS } from '../utils/constants';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user on app startup
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; message?: string }> => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication - check against MOCK_USERS
      const foundUser = MOCK_USERS.find(
        u => u.email === credentials.email
      );
      
      if (!foundUser) {
        return { success: false, message: 'البريد الإلكتروني غير مسجل' };
      }
      
      // In a real app, you would verify the password hash
      // For demo purposes, we'll accept any password
      
      setUser(foundUser);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(foundUser));
      
      return { success: true };
    } catch (error) {
      return { success: false, message: 'حدث خطأ أثناء تسجيل الدخول' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; message?: string }> => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if email already exists
      const existingUser = MOCK_USERS.find(u => u.email === data.email);
      if (existingUser) {
        return { success: false, message: 'البريد الإلكتروني مسجل مسبقاً' };
      }
      
      // Validate student grade requirement
      if (data.role === 'student' && !data.grade) {
        return { success: false, message: 'يجب اختيار الصف الدراسي للطالب' };
      }
      
      // Create new user
      const newUser: User = {
        id: `${data.role}_${Date.now()}`,
        name: data.name,
        email: data.email,
        role: data.role,
        grade: data.grade,
        subjects: data.role === 'teacher' ? [] : undefined,
      };
      
      // In a real app, you would send this to your API
      (MOCK_USERS as any).push(newUser);
      
      setUser(newUser);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
      
      return { success: true };
    } catch (error) {
      return { success: false, message: 'حدث خطأ أثناء التسجيل' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.SELECTED_SUBJECT);
    localStorage.removeItem(STORAGE_KEYS.SELECTED_GRADE);
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};