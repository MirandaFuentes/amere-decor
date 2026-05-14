'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Database } from '@/types/supabase';
import * as crud from '@/lib/supabase/crud';

// Types - Adapted for compatibility with existing components
export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  notes?: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Mesas' | 'Sillas' | 'Decoración' | 'Iluminación' | 'Textiles' | 'Otros';
  price: number;
  stock: number;
  unit: 'pieza' | 'caja' | 'metro' | 'rollo' | 'conjunto';
  image_url?: string;
  description?: string;
  created_at: string;
  // Compatibility fields
  status?: 'available' | 'in-use' | 'maintenance';
  quantity?: number;
  estimatedValue?: number;
}

export interface EventItem {
  id: string;
  event_id: string;
  product_id: string;
  quantity: number;
  price: number;
  notes?: string;
  products?: Product;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  event_date: string;
  event_type: 'Boda' | 'Cumpleaños' | 'Corporativo' | 'Aniversario' | 'Otros';
  status: 'pendiente' | 'confirmado' | 'en_progreso' | 'completado' | 'cancelado';
  budget: number;
  client_id?: string;
  location?: string;
  created_at: string;
  items?: EventItem[];
  // Compatibility fields for existing code
  clientId?: string;
  date?: string;
  type?: string;
  notes?: string;
  clientName?: string; // Will be populated when needed
}

export interface Income {
  id: string;
  amount: number;
  description?: string;
  date: string;
  category: 'anticipo' | 'pago_total' | 'pago_parcial' | 'otros';
  event_id?: string;
  created_at: string;
  // Compatibility fields
  eventId?: string;
  eventName?: string;
}

export interface Expense {
  id: string;
  amount: number;
  description: string;
  date: string;
  category: 'compras' | 'servicios' | 'alquiler' | 'transporte' | 'otros';
  created_at: string;
}

interface AppContextType {
  // Data
  clients: Client[];
  products: Product[];
  events: Event[];
  incomes: Income[];
  expenses: Expense[];
  isLoading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;

  // Clients
  addClient: (client: Omit<Client, 'id' | 'created_at'>) => Promise<void>;
  updateClient: (id: string, data: Partial<Client>) => Promise<void>;
  deleteClient: (id: string) => Promise<void>;
  getClientById: (id: string) => Client | undefined;

  // Products
  addProduct: (product: Omit<Product, 'id' | 'created_at'>) => Promise<void>;
  updateProduct: (id: string, data: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  getLowStockProducts: (threshold?: number) => Product[];
  getProductsByCategory: (category: Product['category']) => Product[];

  // Events
  addEvent: (event: Omit<Event, 'id' | 'created_at'>) => Promise<void>;
  updateEvent: (id: string, data: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  getUpcomingEvents: (limit?: number) => Event[];
  getEventsByClient: (clientId: string) => Event[];
  calculateEventProfit: (eventId: string) => number;

  // Finances
  addIncome: (income: Omit<Income, 'id' | 'created_at'>) => Promise<void>;
  addExpense: (expense: Omit<Expense, 'id' | 'created_at'>) => Promise<void>;
  getTotalIncome: (startDate?: string, endDate?: string) => number;
  getTotalExpenses: (startDate?: string, endDate?: string) => number;
  getNetProfit: (startDate?: string, endDate?: string) => number;

  // Dashboard Metrics
  getDashboardMetrics: () => {
    totalIncome: number;
    totalExpenses: number;
    netProfit: number;
    activeEvents: number;
  };
  getTopProducts: (limit?: number) => { product: string; count: number }[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Helper function to transform Supabase data to component-compatible format
  const transformClient = (client: any): Client => ({
    id: client.id,
    name: client.name,
    email: client.email || '',
    phone: client.phone || '',
    created_at: client.created_at,
  });

  const transformProduct = (product: any): Product => ({
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
    unit: product.unit,
    image_url: product.image_url || undefined,
    description: product.description || undefined,
    created_at: product.created_at,
    // Add compatibility fields
    status: product.stock > 0 ? 'available' : 'in-use',
    quantity: product.stock,
    estimatedValue: product.price * product.stock,
  });

  const transformEvent = (event: any): Event => ({
    id: event.id,
    title: event.title,
    description: event.description || undefined,
    event_date: event.event_date,
    event_type: event.event_type,
    status: event.status,
    budget: event.budget,
    client_id: event.client_id || undefined,
    location: event.location || undefined,
    created_at: event.created_at,
    // Add compatibility fields for existing code
    clientId: event.client_id || undefined,
    date: event.event_date,
    type: event.event_type,
    notes: event.description || undefined,
  });

  const transformIncome = (income: any): Income => ({
    id: income.id,
    amount: income.amount,
    description: income.description || undefined,
    date: income.date,
    category: income.category,
    event_id: income.event_id || undefined,
    created_at: income.created_at,
    eventId: income.event_id || undefined,
  });

  // Load all data from Supabase on mount
  const refreshData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const [clientsData, productsData, eventsData, incomesData, expensesData] = await Promise.all([
        crud.clientsApi.getAll(),
        crud.productsApi.getAll(),
        crud.eventsApi.getAll(),
        crud.incomeApi.getAll(),
        crud.expensesApi.getAll(),
      ]);

      setClients(clientsData.map(transformClient));
      setProducts(productsData.map(transformProduct));

      // Transform events and add client names for compatibility
      const transformedEvents = eventsData.map((event: any) => {
        const transformedEvent = transformEvent(event);
        const client = clientsData.find((c: any) => c.id === event.client_id);
        return {
          ...transformedEvent,
          clientName: client?.name || '',
        };
      });
      setEvents(transformedEvents);

      // Transform income and add event names for compatibility
      const transformedIncome = incomesData.map((income: any) => {
        const transformedIncome = transformIncome(income);
        const event = eventsData.find((e: any) => e.id === income.event_id);
        return {
          ...transformedIncome,
          eventName: event?.title || '',
        };
      });
      setIncomes(transformedIncome);

      setExpenses(expensesData);
    } catch (err) {
      console.error('Error loading data:', err);
      setError('Error al cargar los datos. Por favor recarga la página.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Clients
  const addClient = async (client: Omit<Client, 'id' | 'created_at'>) => {
    try {
      const newClient = await crud.clientsApi.create(client);
      setClients([newClient, ...clients]);
    } catch (err) {
      console.error('Error adding client:', err);
      throw err;
    }
  };

  const updateClient = async (id: string, data: Partial<Client>) => {
    try {
      const updatedClient = await crud.clientsApi.update(id, data);
      setClients(clients.map(client => (client.id === id ? updatedClient : client)));
    } catch (err) {
      console.error('Error updating client:', err);
      throw err;
    }
  };

  const deleteClient = async (id: string) => {
    try {
      await crud.clientsApi.delete(id);
      setClients(clients.filter(client => client.id !== id));
    } catch (err) {
      console.error('Error deleting client:', err);
      throw err;
    }
  };

  const getClientById = (id: string) => clients.find(client => client.id === id);

  // Products
  const addProduct = async (product: Omit<Product, 'id' | 'created_at'>) => {
    try {
      const newProduct = await crud.productsApi.create(product);
      setProducts([newProduct, ...products]);
    } catch (err) {
      console.error('Error adding product:', err);
      throw err;
    }
  };

  const updateProduct = async (id: string, data: Partial<Product>) => {
    try {
      const updatedProduct = await crud.productsApi.update(id, data);
      setProducts(products.map(product => (product.id === id ? updatedProduct : product)));
    } catch (err) {
      console.error('Error updating product:', err);
      throw err;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await crud.productsApi.delete(id);
      setProducts(products.filter(product => product.id !== id));
    } catch (err) {
      console.error('Error deleting product:', err);
      throw err;
    }
  };

  const getLowStockProducts = (threshold: number = 5) => {
    return products.filter(product => product.stock < threshold);
  };

  const getProductsByCategory = (category: Product['category']) => {
    return products.filter(product => product.category === category);
  };

  // Events
  const addEvent = async (event: Omit<Event, 'id' | 'created_at'>) => {
    try {
      const newEvent = await crud.eventsApi.create(event);
      setEvents([...events, newEvent]);
    } catch (err) {
      console.error('Error adding event:', err);
      throw err;
    }
  };

  const updateEvent = async (id: string, data: Partial<Event>) => {
    try {
      const updatedEvent = await crud.eventsApi.update(id, data);
      setEvents(events.map(event => (event.id === id ? updatedEvent : event)));
    } catch (err) {
      console.error('Error updating event:', err);
      throw err;
    }
  };

  const deleteEvent = async (id: string) => {
    try {
      await crud.eventsApi.delete(id);
      setEvents(events.filter(event => event.id !== id));
    } catch (err) {
      console.error('Error deleting event:', err);
      throw err;
    }
  };

  const getUpcomingEvents = (limit: number = 5) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return events
      .filter(event => {
        const eventDate = new Date(event.event_date);
        return eventDate >= today && event.status !== 'cancelado';
      })
      .sort((a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime())
      .slice(0, limit);
  };

  const getEventsByClient = (clientId: string) => {
    return events.filter(event => event.client_id === clientId);
  };

  const calculateEventProfit = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return 0;

    const eventIncome = incomes
      .filter(income => income.event_id === eventId)
      .reduce((sum, income) => sum + income.amount, 0);

    return eventIncome - event.budget;
  };

  // Finances
  const addIncome = async (income: Omit<Income, 'id' | 'created_at'>) => {
    try {
      const newIncome = await crud.incomeApi.create(income);
      setIncomes([newIncome, ...incomes]);
    } catch (err) {
      console.error('Error adding income:', err);
      throw err;
    }
  };

  const addExpense = async (expense: Omit<Expense, 'id' | 'created_at'>) => {
    try {
      const newExpense = await crud.expensesApi.create(expense);
      setExpenses([newExpense, ...expenses]);
    } catch (err) {
      console.error('Error adding expense:', err);
      throw err;
    }
  };

  // Finance calculation functions
  const getTotalIncome = (startDate?: string, endDate?: string) => {
    let filtered = incomes;
    if (startDate) {
      filtered = filtered.filter(income => income.date >= startDate);
    }
    if (endDate) {
      filtered = filtered.filter(income => income.date <= endDate);
    }
    return filtered.reduce((sum, income) => sum + income.amount, 0);
  };

  const getTotalExpenses = (startDate?: string, endDate?: string) => {
    let filtered = expenses;
    if (startDate) {
      filtered = filtered.filter(expense => expense.date >= startDate);
    }
    if (endDate) {
      filtered = filtered.filter(expense => expense.date <= endDate);
    }
    return filtered.reduce((sum, expense) => sum + expense.amount, 0);
  };

  const getNetProfit = (startDate?: string, endDate?: string) => {
    return getTotalIncome(startDate, endDate) - getTotalExpenses(startDate, endDate);
  };

  // Dashboard Metrics
  const getDashboardMetrics = () => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];

    const totalIncome = incomes
      .filter(income => income.date >= startOfMonth)
      .reduce((sum, income) => sum + income.amount, 0);

    const totalExpenses = expenses
      .filter(expense => expense.date >= startOfMonth)
      .reduce((sum, expense) => sum + expense.amount, 0);

    const activeEvents = events.filter(e =>
      e.status === 'pendiente' || e.status === 'confirmado' || e.status === 'en_progreso'
    ).length;

    return {
      totalIncome,
      totalExpenses,
      netProfit: totalIncome - totalExpenses,
      activeEvents,
    };
  };

  const getTopProducts = (limit: number = 5) => {
    const productCounts: { [key: string]: number } = {};

    events.forEach(event => {
      if (event.items) {
        event.items.forEach(item => {
          // For now, we'll use product_id since we don't have product names directly
          const productId = item.product_id;
          productCounts[productId] = (productCounts[productId] || 0) + item.quantity;
        });
      }
    });

    return Object.entries(productCounts)
      .map(([productId, count]) => {
        const product = products.find(p => p.id === productId);
        return {
          product: product?.name || productId,
          count
        };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, limit);
  };

  const value: AppContextType = {
    clients,
    products,
    events,
    incomes,
    expenses,
    isLoading,
    error,
    refreshData,
    addClient,
    updateClient,
    deleteClient,
    getClientById,
    addProduct,
    updateProduct,
    deleteProduct,
    getLowStockProducts,
    getProductsByCategory,
    addEvent,
    updateEvent,
    deleteEvent,
    getUpcomingEvents,
    getEventsByClient,
    calculateEventProfit,
    addIncome,
    addExpense,
    getTotalIncome,
    getTotalExpenses,
    getNetProfit,
    getDashboardMetrics,
    getTopProducts,
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando datos...</p>
        </div>
      </div>
    );
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}