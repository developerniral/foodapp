import { formatPrice } from '../lib/utils';
import { Package, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const MOCK_ORDERS = [
  {
    id: 'ORD-7721',
    created_at: '2024-03-24 14:30',
    total: 35.40,
    status: 'preparing',
    items: [
       { name: 'Signature Beef Burger', quantity: 2 },
       { name: 'Classic Caesar Salad', quantity: 1 }
    ]
  },
  {
    id: 'ORD-6512',
    created_at: '2024-03-20 19:15',
    total: 24.99,
    status: 'delivered',
    items: [
       { name: 'Slow-Cooked Ribs', quantity: 1 }
    ]
  }
];

export default function Orders() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-2 mb-12">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">Order <span className="text-orange-600">History</span></h1>
        <p className="text-gray-500">Track your current orders and view your previous dining experiences.</p>
      </div>

      <div className="space-y-8">
        {MOCK_ORDERS.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="flex flex-col md:flex-row justify-between gap-8">
              <div className="space-y-6 flex-grow">
                {/* Header */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="px-4 py-2 bg-gray-100 rounded-xl font-bold text-gray-900 border border-gray-200">
                    #{order.id}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                     <Clock className="w-4 h-4" />
                     {order.created_at}
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${
                    order.status === 'delivered' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {order.status}
                  </span>
                </div>

                {/* Items */}
                <div className="space-y-4">
                   {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                         <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center font-bold text-gray-400">
                            {item.quantity}x
                         </div>
                         <p className="font-bold text-gray-700">{item.name}</p>
                      </div>
                   ))}
                </div>
              </div>

              {/* Summary & Action */}
              <div className="flex flex-col md:items-end justify-between min-w-[200px]">
                 <div className="md:text-right space-y-1">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Total Amount</span>
                    <p className="text-3xl font-black text-gray-900">{formatPrice(order.total)}</p>
                 </div>
                 
                 {order.status === 'preparing' ? (
                    <button className="w-full md:w-auto bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-orange-600 transition-all flex items-center justify-center gap-2">
                       Track Order
                       <ChevronRight className="w-4 h-4" />
                    </button>
                 ) : (
                    <button className="w-full md:w-auto border-2 border-gray-100 text-gray-500 px-8 py-3 rounded-2xl font-bold hover:bg-orange-50 hover:border-orange-200 hover:text-orange-600 transition-all">
                       Order Again
                    </button>
                 )}
              </div>
            </div>
          </motion.div>
        ))}

        {MOCK_ORDERS.length === 0 && (
           <div className="text-center py-20 space-y-6">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                 <Package className="w-10 h-10" />
              </div>
              <div>
                 <h3 className="text-xl font-bold text-gray-900">No orders yet</h3>
                 <p className="text-gray-500">When you place an order, it will appear here.</p>
              </div>
              <Link to="/menu" className="inline-block bg-orange-600 text-white px-8 py-3 rounded-2xl font-bold">
                 Go to Menu
              </Link>
           </div>
        )}
      </div>
    </div>
  );
}
