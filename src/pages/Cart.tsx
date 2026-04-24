import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../lib/utils';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Cart() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCartStore();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
        <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mx-auto">
          <ShoppingBag className="w-10 h-10 text-orange-600" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-black text-gray-900 leading-tight">Your Cart is Empty</h1>
          <p className="text-gray-500 text-lg max-w-sm mx-auto">
             Looks like you haven't added anything to your cart yet. Time to explore our delicious menu!
          </p>
        </div>
        <Link
          to="/menu"
          className="inline-block bg-orange-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/30 active:scale-95"
        >
          Explore Menu
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    // In a real app, send to API
    alert('Order placed successfully!');
    clearCart();
    navigate('/orders');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-12">
        My <span className="text-orange-600">Cart</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <motion.div
              layout
              key={item.id}
              className="flex items-center gap-6 p-6 bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden shadow-inner">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              
              <div className="flex-grow space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                  <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-gray-400">{item.category}</p>
                
                <div className="flex justify-between items-end pt-2">
                   <div className="flex items-center bg-gray-50 p-1.5 rounded-xl border border-gray-100">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:text-orange-600 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-10 text-center font-bold text-gray-700">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:text-orange-600 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                   </div>
                   <span className="text-xl font-black text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                </div>
              </div>
            </motion.div>
          ))}
          
          <button onClick={clearCart} className="text-gray-400 hover:text-red-500 text-sm font-bold flex items-center gap-2 pt-4">
             <Trash2 className="w-4 h-4" />
             Clear Shopping Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="space-y-8">
           <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-orange-900/5 border border-orange-50 relative overflow-hidden">
              <div className="relative z-10 space-y-8">
                 <h2 className="text-2xl font-black mb-8 border-b border-orange-100 pb-4 text-gray-800">Order Summary</h2>
                 
                 <div className="space-y-4">
                    <div className="flex justify-between text-gray-400 font-medium">
                       <span>Subtotal</span>
                       <span className="text-gray-900 font-bold">{formatPrice(total())}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 font-medium">
                       <span>Delivery Fee</span>
                       <span className="text-orange-600 font-black">FREE</span>
                    </div>
                    <div className="flex justify-between text-gray-400 font-medium">
                       <span>Tax (GST)</span>
                       <span className="text-gray-900 font-bold">{formatPrice(total() * 0.05)}</span>
                    </div>
                 </div>
                 
                 <div className="border-t border-orange-100 pt-6 flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800">Total</span>
                    <span className="text-3xl font-black text-orange-500">{formatPrice(total() * 1.05)}</span>
                 </div>
                 
                 <button
                   onClick={handleCheckout}
                   className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-full font-black text-lg transition-all flex items-center justify-center gap-2 group shadow-xl shadow-orange-200 active:scale-95"
                 >
                    Checkout Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
              
              {/* Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full filter blur-[80px] opacity-40 translate-x-1/2 -translate-y-1/2"></div>
           </div>
           
           <div className="p-8 bg-white rounded-[32px] border border-orange-50 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-orange-200">
                 <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                 <h4 className="font-bold text-gray-800 mb-1">Ma's Rewards</h4>
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 leading-relaxed">Loyalty Points</p>
                 <p className="text-sm text-gray-500 leading-relaxed font-medium">You'll earn <span className="font-bold text-orange-600">{Math.floor(total())} points</span> today!</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
