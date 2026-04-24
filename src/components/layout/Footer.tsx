import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                <span className="text-white font-bold text-2xl">T</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">TastyHub</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Exceptional food, delivered fast to your doorstep. Join our foodie community today.
            </p>
            <div className="flex gap-4">
              <Link to="#" className="p-2 bg-gray-800 rounded-lg hover:bg-orange-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link to="#" className="p-2 bg-gray-800 rounded-lg hover:bg-orange-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link to="#" className="p-2 bg-gray-800 rounded-lg hover:bg-orange-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-sm">Explore</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-orange-500 transition-colors">Food Menu</Link></li>
              <li><Link to="/cart" className="hover:text-orange-500 transition-colors">Shopping Cart</Link></li>
              <li><Link to="/orders" className="hover:text-orange-500 transition-colors">My Orders</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-sm">Get in Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-600 mt-1" />
                <span>123 Foodie Ave, Gourmet City, GC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-orange-600" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-orange-600" />
                <span>hello@tastyhub.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6 uppercase tracking-widest text-sm">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe for weekly deals and new menu alerts.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-gray-800 border-none rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-orange-600 outline-none transition-all"
              />
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-bold transition-all">
                Send
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} TastyHub Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
