import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Star, ChevronLeft, Minus, Plus, ShoppingCart, MessageSquare, Clock, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_RESTAURANT_DATA } from '../services/api';
import { formatPrice } from '../lib/utils';
import { useCartStore } from '../store/cartStore';

export default function FoodDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const food = MOCK_RESTAURANT_DATA.menu.find((f) => f.id === id);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  if (!food) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <p className="text-2xl font-bold text-gray-900">Food not found</p>
        <button onClick={() => navigate('/menu')} className="text-orange-600 font-bold hover:underline">
          Back to Menu
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
       addItem(food);
    }
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-gray-500 hover:text-orange-600 font-bold transition-colors group"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left: Image */}
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl"
        >
          <img
            src={food.image}
            alt={food.name}
            className="w-full h-full object-cover"
            auto-referrer="no-referrer"
          />
          <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl text-white">
            <div className="flex gap-4 items-center">
               <div className="flex bg-orange-600 px-3 py-1 rounded-lg items-center gap-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold">{food.rating}</span>
               </div>
               <span className="text-sm font-medium">{food.reviews_count} Verified Reviews</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Info */}
        <div className="space-y-10">
          <div className="space-y-4">
            <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">{food.category}</span>
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight">{food.name}</h1>
            <p className="text-xl text-gray-500 leading-relaxed max-w-xl">
              {food.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-8 py-6 border-y border-gray-100">
             <div className="flex items-center gap-3">
                <Clock className="w-6 h-6 text-orange-600" />
                <span className="font-bold text-gray-700">15-20 Min</span>
             </div>
             <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-orange-600" />
                <span className="font-bold text-gray-700">Free Delivery</span>
             </div>
             <div className="flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-orange-600" />
                <span className="font-bold text-gray-700">Organic</span>
             </div>
          </div>

          <div className="flex items-center gap-12">
             <div className="space-y-1">
                <span className="text-sm font-medium text-gray-400">Total Price</span>
                <p className="text-4xl font-black text-gray-900">{formatPrice(food.price * quantity)}</p>
             </div>
             
             <div className="flex items-center bg-gray-100 p-2 rounded-2xl">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-orange-600 transition-all font-bold"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center text-xl font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:text-orange-600 transition-all font-bold"
                >
                  <Plus className="w-5 h-5" />
                </button>
             </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-orange-500 text-white py-6 rounded-full font-black text-xl flex items-center justify-center gap-3 hover:bg-orange-600 transition-all shadow-xl shadow-orange-200 active:scale-95"
          >
            <ShoppingCart className="w-7 h-7" />
            Add to Cart
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-32 space-y-12">
         <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
               <h2 className="text-3xl md:text-4xl font-black text-gray-800">What Our <span className="text-orange-500">Clients Say</span></h2>
               <p className="text-gray-500 text-sm font-medium">Real feedback from over 1,000 orders of this dish.</p>
            </div>
            <button className="bg-gray-800 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-500 transition-all shadow-lg text-sm uppercase tracking-wider">
               Write a Review
            </button>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MOCK_RESTAURANT_DATA.reviews.map((review) => (
               <div key={review.id} className="p-8 bg-white rounded-[2.5rem] border border-orange-50 space-y-4 shadow-sm">
                  <div className="flex justify-between items-start">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center font-black text-orange-600 border border-orange-100">
                           {review.user_name.charAt(0)}
                        </div>
                        <div>
                           <h4 className="font-bold text-gray-800 tracking-tight">{review.user_name}</h4>
                           <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{review.created_at}</span>
                        </div>
                     </div>
                     <div className="flex gap-1 text-orange-400">
                        {Array.from({ length: review.rating }).map((_, i) => (
                           <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                     </div>
                  </div>
                  <p className="text-gray-500 italic leading-relaxed text-sm font-medium">"{review.comment}"</p>
               </div>
            ))}
         </div>
      </section>
    </div>
  );
}
