import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Star, Clock, Trophy, ShieldCheck } from 'lucide-react';
import { MOCK_RESTAURANT_DATA } from '../services/api';
import { formatPrice } from '../lib/utils';

export default function Home() {
  const featuredFoods = MOCK_RESTAURANT_DATA.menu.slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-full object-cover brightness-[0.4]"
            auto-referrer="no-referrer"
            alt="Hero background"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <span className="inline-block px-4 py-1.5 bg-orange-600/20 border border-orange-500/30 text-orange-400 rounded-full text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                Deliciously Crafted
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
                Satisfy Your <span className="text-orange-500">Cravings</span> in Every Bite.
              </h1>
              <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
                Experience the finest culinary delights delivered straight to your door. Fresh ingredients, expert chefs, and fast delivery.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/menu"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 group transition-all shadow-xl shadow-orange-200"
              >
                Order Now
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/menu"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md px-8 py-4 rounded-full font-bold text-lg transition-all"
              >
                View Menu
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex items-center gap-8 pt-8"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 overflow-hidden ring-4 ring-orange-500/10">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex gap-1 text-orange-500 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
                <p className="text-gray-400 font-bold tracking-tight"><span className="text-white font-black">10k+</span> Happy Foodies</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Clock, title: 'Express Delivery', desc: 'Get your food in less than 30 minutes with our network of riders.' },
            { icon: Trophy, title: 'Chef Curated', desc: 'Only the freshest ingredients from our trusted local partners.' },
            { icon: ShieldCheck, title: 'Safe Checkout', desc: 'Secure and seamless checkout with multiple payment options.' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 bg-white border border-orange-50 rounded-[32px] shadow-sm hover:shadow-xl hover:shadow-orange-900/5 transition-all group"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
                <feature.icon className="w-8 h-8 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-black text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Menu */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <span className="text-orange-500 font-black uppercase tracking-[0.2em] text-[10px]">Popular Dishes</span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-800">Chef's Recommendations</h2>
          </div>
          <Link to="/menu" className="bg-white text-orange-600 px-6 py-2 rounded-full font-bold border border-orange-100 hover:bg-orange-500 hover:text-white transition-all text-sm flex items-center gap-1">
            Explore Menu <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredFoods.map((food, i) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-orange-900/10 transition-all border border-orange-50 flex flex-col p-4"
            >
              <div className="relative h-64 overflow-hidden rounded-[32px]">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  auto-referrer="no-referrer"
                />
                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2.5 rounded-full text-orange-500 shadow-sm hover:bg-orange-500 hover:text-white transition-all">
                  <Star className="w-4 h-4 fill-current" />
                </button>
              </div>
              <div className="p-6 space-y-4 flex flex-col flex-grow">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 py-1 px-3 bg-orange-50 rounded-full">
                    {food.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 mt-3 truncate">{food.name}</h3>
                </div>
                <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed flex-grow">
                  {food.description}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-orange-50">
                  <span className="text-2xl font-black text-gray-900">{formatPrice(food.price)}</span>
                  <Link
                    to={`/food/${food.id}`}
                    className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 transition-all"
                  >
                    +
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-orange-500 rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-2xl shadow-orange-900/20">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-white">
              <h2 className="text-4xl md:text-7xl font-black leading-[1.05]">
                Get <span className="text-orange-200 underline decoration-4 underline-offset-8">50% OFF</span> on first order.
              </h2>
              <p className="text-lg text-orange-50 font-medium max-w-sm">
                Join our community of food lovers and experience the best gourmet delivery service.
              </p>
              <Link
                to="/register"
                className="inline-block bg-white text-orange-600 px-10 py-5 rounded-full font-black text-lg hover:bg-orange-50 transition-all shadow-2xl shadow-orange-950/20 active:scale-95"
              >
                Join Now
              </Link>
            </div>
            <div className="hidden md:block relative">
              <img
                src="https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=800&auto=format&fit=crop"
                className="w-full h-[450px] object-cover rounded-[3rem] shadow-2xl skew-y-3"
                auto-referrer="no-referrer"
                alt="App promo"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-3xl shadow-xl border border-orange-50 flex items-center gap-3">
                 <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-green-600" />
                 </div>
                 <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Verified service</p>
                    <p className="text-sm font-bold text-gray-800 tracking-tight">Best Food 2024</p>
                 </div>
              </div>
            </div>
          </div>
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-orange-400 rounded-full filter blur-[100px] opacity-60 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-800 rounded-full filter blur-[100px] opacity-40 translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </section>
    </div>
  );
}
