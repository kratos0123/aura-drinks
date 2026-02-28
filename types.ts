// lib/types.ts

export interface Drink {
  id: string;
  name: string;
  tagline: string;
  description: string;
  flavor: string;
  color: string;
  image_url?: string;
  price: number;
  energy_score: number;      // 0–100
  hydration_score: number;   // 0–100
  caffeine_mg: number;
  ingredients: string[];
  moods: string[];           // ['calm', 'focused', etc.]
  is_featured: boolean;
  created_at: string;
}

export interface CartItem {
  drink: Drink;
  quantity: number;
}

export interface MixologyMessage {
  role: 'user' | 'assistant';
  content: string;
}
