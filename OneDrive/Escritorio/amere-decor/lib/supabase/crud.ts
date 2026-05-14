import { createClient } from './client'
import type { Database } from '@/types/supabase'

const supabase = createClient()

// Types
type Client = Database['public']['Tables']['clients']['Row']
type ClientInsert = Database['public']['Tables']['clients']['Insert']
type ClientUpdate = Database['public']['Tables']['clients']['Update']

type Product = Database['public']['Tables']['products']['Row']
type ProductInsert = Database['public']['Tables']['products']['Insert']
type ProductUpdate = Database['public']['Tables']['products']['Update']

type Event = Database['public']['Tables']['events']['Row']
type EventInsert = Database['public']['Tables']['events']['Insert']
type EventUpdate = Database['public']['Tables']['events']['Update']

type EventItem = Database['public']['Tables']['event_items']['Row']
type EventItemInsert = Database['public']['Tables']['event_items']['Insert']
type EventItemUpdate = Database['public']['Tables']['event_items']['Update']

type Income = Database['public']['Tables']['income']['Row']
type IncomeInsert = Database['public']['Tables']['income']['Insert']
type IncomeUpdate = Database['public']['Tables']['income']['Update']

type Expense = Database['public']['Tables']['expenses']['Row']
type ExpenseInsert = Database['public']['Tables']['expenses']['Insert']
type ExpenseUpdate = Database['public']['Tables']['expenses']['Update']

// Clients
export const clientsApi = {
  getAll: async (): Promise<Client[]> => {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  },

  getById: async (id: string): Promise<Client | null> => {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  create: async (client: ClientInsert): Promise<Client> => {
    const { data, error } = await supabase
      .from('clients')
      .insert(client)
      .select()
      .single()

    if (error) throw error
    return data
  },

  update: async (id: string, client: ClientUpdate): Promise<Client> => {
    const { data, error } = await supabase
      .from('clients')
      .update(client)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('clients')
      .delete()
      .eq('id', id)

    if (error) throw error
  }
}

// Products
export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  },

  getById: async (id: string): Promise<Product | null> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  create: async (product: ProductInsert): Promise<Product> => {
    const { data, error } = await supabase
      .from('products')
      .insert(product)
      .select()
      .single()

    if (error) throw error
    return data
  },

  update: async (id: string, product: ProductUpdate): Promise<Product> => {
    const { data, error } = await supabase
      .from('products')
      .update(product)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  getByCategory: async (category: string): Promise<Product[]> => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', category)
      .order('name')

    if (error) throw error
    return data
  }
}

// Events
export const eventsApi = {
  getAll: async (): Promise<Event[]> => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: true })

    if (error) throw error
    return data
  },

  getById: async (id: string): Promise<Event | null> => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  create: async (event: EventInsert): Promise<Event> => {
    const { data, error } = await supabase
      .from('events')
      .insert(event)
      .select()
      .single()

    if (error) throw error
    return data
  },

  update: async (id: string, event: EventUpdate): Promise<Event> => {
    const { data, error } = await supabase
      .from('events')
      .update(event)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  getUpcoming: async (limit: number = 5): Promise<Event[]> => {
    const today = new Date().toISOString().split('T')[0]

    const { data, error } = await supabase
      .from('events')
      .select('*')
      .gte('event_date', today)
      .neq('status', 'cancelado')
      .order('event_date', { ascending: true })
      .limit(limit)

    if (error) throw error
    return data
  },

  getByClient: async (clientId: string): Promise<Event[]> => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('client_id', clientId)
      .order('event_date', { ascending: false })

    if (error) throw error
    return data
  }
}

// Event Items
export const eventItemsApi = {
  getByEvent: async (eventId: string): Promise<EventItem[]> => {
    const { data, error } = await supabase
      .from('event_items')
      .select('*, products(*)')
      .eq('event_id', eventId)

    if (error) throw error
    return data
  },

  create: async (item: EventItemInsert): Promise<EventItem> => {
    const { data, error } = await supabase
      .from('event_items')
      .insert(item)
      .select()
      .single()

    if (error) throw error
    return data
  },

  update: async (id: string, item: EventItemUpdate): Promise<EventItem> => {
    const { data, error } = await supabase
      .from('event_items')
      .update(item)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('event_items')
      .delete()
      .eq('id', id)

    if (error) throw error
  }
}

// Income
export const incomeApi = {
  getAll: async (): Promise<Income[]> => {
    const { data, error } = await supabase
      .from('income')
      .select('*')
      .order('date', { ascending: false })

    if (error) throw error
    return data
  },

  create: async (income: IncomeInsert): Promise<Income> => {
    const { data, error } = await supabase
      .from('income')
      .insert(income)
      .select()
      .single()

    if (error) throw error
    return data
  },

  update: async (id: string, income: IncomeUpdate): Promise<Income> => {
    const { data, error } = await supabase
      .from('income')
      .update(income)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('income')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  getByEvent: async (eventId: string): Promise<Income[]> => {
    const { data, error } = await supabase
      .from('income')
      .select('*')
      .eq('event_id', eventId)
      .order('date', { ascending: false })

    if (error) throw error
    return data
  }
}

// Expenses
export const expensesApi = {
  getAll: async (): Promise<Expense[]> => {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false })

    if (error) throw error
    return data
  },

  create: async (expense: ExpenseInsert): Promise<Expense> => {
    const { data, error } = await supabase
      .from('expenses')
      .insert(expense)
      .select()
      .single()

    if (error) throw error
    return data
  },

  update: async (id: string, expense: ExpenseUpdate): Promise<Expense> => {
    const { data, error } = await supabase
      .from('expenses')
      .update(expense)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  delete: async (id: string): Promise<void> => {
    const { error } = await supabase
      .from('expenses')
      .delete()
      .eq('id', id)

    if (error) throw error
  }
}