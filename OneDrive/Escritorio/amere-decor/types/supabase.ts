export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: 'admin' | 'editor'
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          role?: 'admin' | 'editor'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          role?: 'admin' | 'editor'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      clients: {
        Row: {
          id: string
          name: string
          email: string | null
          phone: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email?: string | null
          phone?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string | null
          phone?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          category: 'Mesas' | 'Sillas' | 'Decoración' | 'Iluminación' | 'Textiles' | 'Otros'
          price: number
          stock: number
          unit: 'pieza' | 'caja' | 'metro' | 'rollo' | 'conjunto'
          image_url: string | null
          description: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          category: 'Mesas' | 'Sillas' | 'Decoración' | 'Iluminación' | 'Textiles' | 'Otros'
          price?: number
          stock?: number
          unit?: 'pieza' | 'caja' | 'metro' | 'rollo' | 'conjunto'
          image_url?: string | null
          description?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          category?: 'Mesas' | 'Sillas' | 'Decoración' | 'Iluminación' | 'Textiles' | 'Otros'
          price?: number
          stock?: number
          unit?: 'pieza' | 'caja' | 'metro' | 'rollo' | 'conjunto'
          image_url?: string | null
          description?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      events: {
        Row: {
          id: string
          title: string
          description: string | null
          event_date: string
          event_type: 'Boda' | 'Cumpleaños' | 'Corporativo' | 'Aniversario' | 'Otros'
          status: 'pendiente' | 'confirmado' | 'en_progreso' | 'completado' | 'cancelado'
          budget: number
          client_id: string | null
          location: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          event_date: string
          event_type?: 'Boda' | 'Cumpleaños' | 'Corporativo' | 'Aniversario' | 'Otros'
          status?: 'pendiente' | 'confirmado' | 'en_progreso' | 'completado' | 'cancelado'
          budget?: number
          client_id?: string | null
          location?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          event_date?: string
          event_type?: 'Boda' | 'Cumpleaños' | 'Corporativo' | 'Aniversario' | 'Otros'
          status?: 'pendiente' | 'confirmado' | 'en_progreso' | 'completado' | 'cancelado'
          budget?: number
          client_id?: string | null
          location?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      event_items: {
        Row: {
          id: string
          event_id: string
          product_id: string
          quantity: number
          price: number
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          event_id: string
          product_id: string
          quantity?: number
          price?: number
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          event_id?: string
          product_id?: string
          quantity?: number
          price?: number
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      income: {
        Row: {
          id: string
          amount: number
          description: string | null
          date: string
          category: 'anticipo' | 'pago_total' | 'pago_parcial' | 'otros'
          event_id: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          amount: number
          description?: string | null
          date: string
          category?: 'anticipo' | 'pago_total' | 'pago_parcial' | 'otros'
          event_id?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          amount?: number
          description?: string | null
          date?: string
          category?: 'anticipo' | 'pago_total' | 'pago_parcial' | 'otros'
          event_id?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      expenses: {
        Row: {
          id: string
          amount: number
          description: string
          date: string
          category: 'compras' | 'servicios' | 'alquiler' | 'transporte' | 'otros'
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          amount: number
          description: string
          date: string
          category?: 'compras' | 'servicios' | 'alquiler' | 'transporte' | 'otros'
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          amount?: number
          description?: string
          date?: string
          category?: 'compras' | 'servicios' | 'alquiler' | 'transporte' | 'otros'
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}