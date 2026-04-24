import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Search, Filter, ShoppingCart, Info } from 'lucide-react';
import { MOCK_RESTAURANT_DATA } from '../services/api';
import { formatPrice } from '../lib/utils';
import { useCartStore } from '../store/cartStore';
import { Link } from 'react-router-dom';

const CATEGORIES = ['All', 'Burgers', 'Pizza', 'Sushi', 'Salads', 'Main Course', 'Desserts'];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const addItem = useCartStore((state) => state.addItem);

  const filteredMenu = useMemo(() => {
    return MOCK_RESTAURANT_DATA.menu.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const CATEGORY_ICONS: Record<string, string> = {
    'All': '🍴',
    'Burgers': '🍔',
    'Pizza': '🍕',
    'Sushi': '🍣',
    'Salads': '🥗',
    'Main Course': '🍝',
    'Desserts': '🍰'
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Sidebar: Categories */}
        <aside className="lg:w-64 shrink-0 space-y-8">
          <div className="space-y-4">
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2">Categories</p>
             <div className="flex flex-col gap-2">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`flex items-center gap-3 p-4 rounded-2xl transition-all font-bold text-sm ${
                      activeCategory === category
                        ? 'bg-orange-500 text-white shadow-xl shadow-orange-200 translate-x-2'
                        : 'bg-white text-gray-500 hover:bg-orange-50 hover:text-orange-600 border border-orange-50'
                    }`}
                  >
                    <span className="text-xl">{CATEGORY_ICONS[category] || '🍽️'}</span>
                    <span>{category}</span>
                  </button>
                ))}
             </div>
          </div>

          <div className="p-6 bg-orange-100 rounded-[2rem] border border-orange-200 relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-xs font-black text-orange-800 uppercase tracking-wider">Free Delivery!</p>
              <p className="text-[10px] text-orange-600 mt-2 font-medium leading-relaxed">Orders above $50 qualify for express free shipping.</p>
            </div>
            <div className="absolute top-0 right-0 w-20 h-20 bg-orange-200 rounded-full filter blur-2xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </aside>

        {/* Main: Content */}
        <main className="flex-1 space-y-8">
          {/* Top Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-2xl font-black text-gray-800">Popular Dishes</h2>
            
            <div className="relative w-full md:w-80 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
              <input
                type="text"
                placeholder="Search favorite dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-orange-100 rounded-2xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-orange-200 outline-none transition-all shadow-sm focus:shadow-md"
              />
            </div>
          </div>

          {/* Food Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredMenu.map((food) => (
                <motion.div
                  layout
                  key={food.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white p-4 rounded-[40px] shadow-sm border border-orange-50 flex flex-col relative group"
                >
                  <div className="h-48 bg-orange-50 rounded-[32px] overflow-hidden mb-4 relative">
                    <img 
                      src={food.image} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      alt={food.name}
                    />
                    <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-full text-orange-500 shadow-sm border border-white">
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                    <Link
                      to={`/food/${food.id}`}
                      className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/20 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100"
                    >
                       <span className="bg-white text-orange-600 px-4 py-2 rounded-full font-bold text-xs shadow-lg">View Details</span>
                    </Link>
                  </div>
                  
                  <div className="px-2 space-y-1">
                    <h3 className="font-bold text-gray-800 tracking-tight truncate">{food.name}</h3>
                    <div className="flex items-center gap-1 text-orange-500">
                      <span className="text-xs font-black">{food.rating}</span>
                      <div className="flex text-[10px]">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < Math.floor(food.rating) ? 'fill-current' : 'text-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6 px-2">
                    <span className="text-xl font-black text-gray-900">{formatPrice(food.price)}</span>
                    <button 
                      onClick={() => addItem(food)}
                      className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white text-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-200 transition-all active:scale-90"
                    >
                      +
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredMenu.length === 0 && (
            <div className="text-center py-20 bg-white rounded-[3rem] border border-orange-50 shadow-sm">
              <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-orange-200" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">No dishes found</h3>
              <p className="text-gray-500 text-sm">Try exploring different categories.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
