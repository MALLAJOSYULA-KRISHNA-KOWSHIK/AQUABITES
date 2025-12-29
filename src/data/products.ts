export interface Product {
  id: string;
  name: string;
  image?: string;
  image_url?: string;
  price: number;
  unit?: 'kg' | 'piece';
  price_unit?: string;
  inStock?: boolean;
  in_stock?: boolean;
  stock?: 'available' | 'limited' | 'last left' | 'not available';
  freshness?: 'fresh_today' | 'caught_yesterday' | 'sold_out';
  category: 'fish' | 'prawns' | 'crab' | 'others';
  origin?: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
}

// Empty products array - will be populated from Firebase Firestore
export const products: Product[] = [];

export const categories = [
  { id: 'all', label: 'All', icon: '🐟' },
  { id: 'fish', label: 'Fish', icon: '🐟' },
  { id: 'prawns', label: 'Prawns', icon: '🦐' },
  { id: 'crab', label: 'Crab', icon: '🦀' },
  { id: 'others', label: 'Others', icon: '🦑' }
];
