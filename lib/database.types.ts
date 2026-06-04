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
          id: string;
          email: string | null;
          full_name: string | null;
          avatar_url: string | null;
          is_premium: boolean | null;
          created_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          is_premium?: boolean | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          full_name?: string | null;
          avatar_url?: string | null;
          is_premium?: boolean | null;
          created_at?: string;
        };
      };
      generations: {
        Row: {
          id: string;
          user_id: string | null;
          situation: string;
          tone: string;
          channel: string;
          context: string | null;
          generated_response: Json;
          is_ai_generated: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          situation: string;
          tone: string;
          channel: string;
          context?: string | null;
          generated_response: Json;
          is_ai_generated?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          situation?: string;
          tone?: string;
          channel?: string;
          context?: string | null;
          generated_response?: Json;
          is_ai_generated?: boolean;
          created_at?: string;
        };
      };
      feedback: {
        Row: {
          id: string;
          user_id: string | null;
          generation_id: string | null;
          rating: number | null;
          comment: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          generation_id?: string | null;
          rating?: number | null;
          comment?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          generation_id?: string | null;
          rating?: number | null;
          comment?: string | null;
          created_at?: string;
        };
      };
      waitlist: {
        Row: {
          id: string;
          email: string;
          situation: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          situation?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          situation?: string | null;
          created_at?: string;
        };
      };
    };
  };
}
