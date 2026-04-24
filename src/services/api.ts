import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Mock data for initial preview when API is not reachable
export const MOCK_RESTAURANT_DATA = {
  menu: [
    {
      id: '1',
      name: 'Signature Beef Burger',
      description: 'Double juicy beef patty with melted cheddar, caramelised onions, and our secret sauce.',
      price: 14.99,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
      category: 'Burgers',
      rating: 4.8,
      reviews_count: 124,
    },
    {
      id: '2',
      name: 'Truffle Mushroom Pizza',
      description: 'White base with forest mushrooms, truffle oil, fresh thyme, and mozzarella.',
      price: 18.50,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
      category: 'Pizza',
      rating: 4.9,
      reviews_count: 89,
    },
    {
      id: '3',
      name: 'Classic Caesar Salad',
      description: 'Crisp romaine lettuce, herb croutons, parmesan shavings, and house-made dressing.',
      price: 12.00,
      image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=800&auto=format&fit=crop',
      category: 'Salads',
      rating: 4.5,
      reviews_count: 56,
    },
    {
      id: '4',
      name: 'Spicy Salmon Sushi Roll',
      description: 'Fresh salmon with spicy mayro, cucumber, and avocado topped with sesame seeds.',
      price: 16.00,
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop',
      category: 'Sushi',
      rating: 4.7,
      reviews_count: 112,
    },
    {
      id: '5',
      name: 'Slow-Cooked Ribs',
      description: 'Fall-off-the-bone pork ribs glazed in our signature smoky BBQ sauce.',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
      category: 'Main Course',
      rating: 4.9,
      reviews_count: 215,
    },
    {
      id: '6',
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with a molten center, served with vanilla bean ice cream.',
      price: 8.50,
      image: 'https://images.unsplash.com/photo-1624353339193-2f039182a1f1?q=80&w=800&auto=format&fit=crop',
      category: 'Desserts',
      rating: 4.9,
      reviews_count: 312,
    }
  ],
  reviews: [
    {
      id: '1',
      user_name: 'Alex Johnson',
      rating: 5,
      comment: 'The burger was incredible! Best I have had in a long time.',
      created_at: '2024-03-20',
    },
    {
      id: '2',
      user_name: 'Sarah Miller',
      rating: 4,
      comment: 'Great atmosphere and the pizza was delicious.',
      created_at: '2024-03-18',
    }
  ]
};
