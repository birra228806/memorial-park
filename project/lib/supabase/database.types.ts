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
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'user' | 'admin'
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'user' | 'admin'
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'user' | 'admin'
          created_at?: string
        }
      }
      memorials: {
        Row: {
          id: string
          owner_id: string
          full_name: string
          date_of_birth: string | null
          date_of_passing: string | null
          bio: string | null
          photo_url: string | null
          cover_photo_url: string | null
          location: string | null
          is_public: boolean
          slug: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          owner_id: string
          full_name: string
          date_of_birth?: string | null
          date_of_passing?: string | null
          bio?: string | null
          photo_url?: string | null
          cover_photo_url?: string | null
          location?: string | null
          is_public?: boolean
          slug: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          owner_id?: string
          full_name?: string
          date_of_birth?: string | null
          date_of_passing?: string | null
          bio?: string | null
          photo_url?: string | null
          cover_photo_url?: string | null
          location?: string | null
          is_public?: boolean
          slug?: string
          created_at?: string
          updated_at?: string
        }
      }
      tributes: {
        Row: {
          id: string
          memorial_id: string
          user_id: string | null
          type: 'candle' | 'flower' | 'message' | 'video' | 'photo' | 'prayer'
          content: string | null
          media_url: string | null
          author_name: string
          is_eternal: boolean
          expires_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          memorial_id: string
          user_id?: string | null
          type: 'candle' | 'flower' | 'message' | 'video' | 'photo' | 'prayer'
          content?: string | null
          media_url?: string | null
          author_name: string
          is_eternal?: boolean
          expires_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          memorial_id?: string
          user_id?: string | null
          type?: 'candle' | 'flower' | 'message' | 'video' | 'photo' | 'prayer'
          content?: string | null
          media_url?: string | null
          author_name?: string
          is_eternal?: boolean
          expires_at?: string | null
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          description: string | null
          price: number
          type: string
          duration_days: number | null
          icon: string | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          price: number
          type: string
          duration_days?: number | null
          icon?: string | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          price?: number
          type?: string
          duration_days?: number | null
          icon?: string | null
          is_active?: boolean
          created_at?: string
        }
      }
      purchases: {
        Row: {
          id: string
          user_id: string
          memorial_id: string
          product_id: string
          amount: number
          currency: string
          status: 'pending' | 'completed' | 'failed' | 'refunded'
          stripe_payment_id: string | null
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          memorial_id: string
          product_id: string
          amount: number
          currency?: string
          status?: 'pending' | 'completed' | 'failed' | 'refunded'
          stripe_payment_id?: string | null
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          memorial_id?: string
          product_id?: string
          amount?: number
          currency?: string
          status?: 'pending' | 'completed' | 'failed' | 'refunded'
          stripe_payment_id?: string | null
          metadata?: Json | null
          created_at?: string
        }
      }
      visits: {
        Row: {
          id: string
          memorial_id: string
          visitor_id: string | null
          ip_address: string | null
          country: string | null
          city: string | null
          user_agent: string | null
          referrer: string | null
          created_at: string
        }
        Insert: {
          id?: string
          memorial_id: string
          visitor_id?: string | null
          ip_address?: string | null
          country?: string | null
          city?: string | null
          user_agent?: string | null
          referrer?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          memorial_id?: string
          visitor_id?: string | null
          ip_address?: string | null
          country?: string | null
          city?: string | null
          user_agent?: string | null
          referrer?: string | null
          created_at?: string
        }
      }
      chat_messages: {
        Row: {
          id: string
          memorial_id: string
          user_id: string | null
          session_id: string
          message: string
          is_ai: boolean
          created_at: string
        }
        Insert: {
          id?: string
          memorial_id: string
          user_id?: string | null
          session_id: string
          message: string
          is_ai?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          memorial_id?: string
          user_id?: string | null
          session_id?: string
          message?: string
          is_ai?: boolean
          created_at?: string
        }
      }
    }
  }
}
