import React from 'react';
import { alerts } from '../data';
import { Bell } from 'lucide-react';

export const Alerts: React.FC = () => {
  return (
    <div className="p-4 pb-24 min-h-full bg-gray-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="flex items-center justify-between mb-6">
         <h2 className="text-xl font-bold text-gray-800">Alerts & Notifications</h2>
         <button className="text-sm text-blue-600 font-medium hover:text-blue-700">Mark all read</button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4">
            <div className={`w-12 h-12 rounded-full ${alert.bg} ${alert.color} flex items-center justify-center shrink-0`}>
              <alert.icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-gray-800 text-sm">{alert.type} Alert</h3>
                <span className="text-[10px] text-gray-400">{alert.time}</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{alert.message}</p>
            </div>
            {alert.id === 1 && (
                <div className="w-2 h-2 rounded-full bg-red-500 mt-2"></div>
            )}
          </div>
        ))}

        <div className="flex items-center justify-center py-8 opacity-50">
            <div className="text-center">
                <Bell className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                <p className="text-xs text-gray-400">No more recent alerts</p>
            </div>
        </div>
      </div>
    </div>
  );
};
