import React from 'react';
import { Package, Clock, AlertTriangle, ChevronRight, Truck } from 'lucide-react';
import { orders } from '../data';

interface DashboardProps {
  setTab: (tab: string) => void;
  setSelectedOrder: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setTab, setSelectedOrder }) => {
  const stats = [
    { label: 'Active Orders', value: '12', icon: Package, color: 'bg-blue-500' },
    { label: 'On Time', value: '85%', icon: Clock, color: 'bg-green-500' },
    { label: 'Delay Risk', value: '3', icon: AlertTriangle, color: 'bg-amber-500' },
  ];

  return (
    <div className="p-4 pb-24 space-y-6 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
            <div className={`w-10 h-10 rounded-full ${stat.color} bg-opacity-10 flex items-center justify-center mb-2`}>
              <stat.icon className={`w-5 h-5 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
            <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
            <span className="text-xs text-gray-500 font-medium">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-5 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
        <h2 className="text-lg font-bold mb-1 relative z-10">Predictive Insights</h2>
        <p className="text-blue-100 text-sm mb-4 relative z-10">AI forecasts a 15 min delay for downtown routes due to traffic.</p>
        <div className="flex gap-2 relative z-10">
          <button 
            onClick={() => setTab('optimize')}
            className="bg-white text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold shadow-sm hover:bg-blue-50 transition"
          >
            Optimize Route
          </button>
          <button 
             onClick={() => setTab('tracking')}
             className="bg-blue-500 bg-opacity-40 text-white border border-white/20 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-opacity-50 transition"
          >
            View Map
          </button>
        </div>
      </div>

      {/* Active Orders List */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-800">Active Deliveries</h3>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700">See All</button>
        </div>
        
        <div className="space-y-3">
          {orders.slice(0, 3).map((order) => (
            <div 
              key={order.id} 
              onClick={() => {
                setSelectedOrder(order.id);
                setTab('tracking');
              }}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={`mt-1 w-10 h-10 rounded-full flex items-center justify-center ${
                  order.status === 'In Transit' ? 'bg-blue-50 text-blue-600' :
                  order.status === 'Delayed' ? 'bg-amber-50 text-amber-600' :
                  order.status === 'Delivered' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'
                }`}>
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">{order.id}</h4>
                  <p className="text-xs text-gray-500 mb-1">{order.address}</p>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${
                     order.status === 'In Transit' ? 'bg-blue-100 text-blue-700' :
                     order.status === 'Delayed' ? 'bg-amber-100 text-amber-700' :
                     order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-bold text-gray-700">{order.eta}</span>
                <span className="text-[10px] text-gray-400">ETA</span>
                <ChevronRight className="w-4 h-4 text-gray-300 mt-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
