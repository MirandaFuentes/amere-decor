'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor';
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isEditor: boolean;
}

// Tipo interno para usuarios con contraseña (solo para desarrollo)
interface UserWithPassword extends User {
  password: string;
}

// Usuarios predefinidos (en producción esto vendría de una base de datos)
const USERS: UserWithPassword[] = [
  {
    id: '1',
    name: 'Amaré Decor',
    email: 'amare.2520mp@gmail.com',
    role: 'admin',
    password: 'MeliAlly_2520#', // En producción usar hash
  },
  {
    id: '2',
    name: 'Editor Amaré',
    email: 'ampr0707@gmail.com',
    role: 'editor',
    password: '12345678',
  },
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar usuario del localStorage al iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem('amere-user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing user from localStorage:', error);
        localStorage.removeItem('amere-user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 500));

    // Buscar usuario por email
    const foundUser = USERS.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      return false;
    }

    // Verificar contraseña
    if (foundUser.password !== password) {
      return false;
    }

    // Crear objeto de usuario sin contraseña
    const userWithoutPassword: User = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      role: foundUser.role,
    };

    setUser(userWithoutPassword);
    localStorage.setItem('amere-user', JSON.stringify(userWithoutPassword));

    // También guardar en cookie para middleware
    document.cookie = 'amere-user=true; path=/; max-age=86400'; // 24 horas

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('amere-user');
    document.cookie = 'amere-user=; path=/; max-age=0'; // Eliminar cookie
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isEditor: user?.role === 'editor' || user?.role === 'admin',
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Exportar usuarios para referencia (solo para desarrollo)
export const getCredentials = () => {
  return USERS.map(u => ({
    email: u.email,
    password: u.password,
    name: u.name,
    role: u.role,
  }));
};
