import React from "react";
import { Package, Truck, TrendingUp, ChevronRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: '9am', efficiency: 85 },
  { name: '10am', efficiency: 88 },
  { name: '11am', efficiency: 92 },
  { name: '12pm', efficiency: 90 },
  { name: '1pm', efficiency: 75 },
  { name: '2pm', efficiency: 85 },
  { name: '3pm', efficiency: 95 },
];

interface DashboardProps {
  onChangeTab: (tab: string) => void;
}

export function Dashboard({ onChangeTab }: DashboardProps) {
  return (
    <div className="p-4 space-y-6 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Good Afternoon</h1>
          <p className="text-gray-500">You have 8 active orders</p>
        </div>
        <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
          JD
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-600 text-white p-4 rounded-xl shadow-lg shadow-blue-200">
          <div className="flex items-center space-x-2 mb-2 opacity-90">
            <Package size={18} />
            <span className="text-sm font-medium">Pending</span>
          </div>
          <div className="text-2xl font-bold">12</div>
          <div className="text-xs opacity-80 mt-1">+2 from yesterday</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-2 mb-2 text-green-600">
            <Truck size={18} />
            <span className="text-sm font-medium">Completed</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">45</div>
          <div className="text-xs text-gray-400 mt-1">98% on time</div>
        </div>
      </div>

      {/* Predictive Chart */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <TrendingUp size={16} className="text-blue-500" />
            Efficiency Trend
          </h3>
          <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">High</span>
        </div>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorEff" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ fontSize: '12px', color: '#374151' }}
              />
              <Area type="monotone" dataKey="efficiency" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorEff)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">Quick Actions</h3>
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            onClick={() => onChangeTab('prediction')}
            className="flex-shrink-0 bg-indigo-50 text-indigo-700 px-4 py-3 rounded-xl font-medium text-sm flex items-center gap-2"
          >
            Predict Time
          </button>
          <button 
            onClick={() => onChangeTab('optimize')}
            className="flex-shrink-0 bg-emerald-50 text-emerald-700 px-4 py-3 rounded-xl font-medium text-sm flex items-center gap-2"
          >
            Optimize Route
          </button>
          <button 
             onClick={() => onChangeTab('tracking')}
            className="flex-shrink-0 bg-orange-50 text-orange-700 px-4 py-3 rounded-xl font-medium text-sm flex items-center gap-2"
          >
            Track Order
          </button>
        </div>
      </div>

      {/* Active Orders */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold text-gray-900">Active Orders</h3>
          <button className="text-sm text-blue-600 font-medium">View All</button>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                  <Package size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Order #{2039 + item}</h4>
                  <p className="text-xs text-gray-500">Electronics • 2.5kg</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
