import React from 'react';
import { ChevronLeft, MapPin, Phone, MessageSquare, Clock, CheckCircle } from 'lucide-react';
import { orders } from '../data';

interface OrderTrackingProps {
  orderId: string | null;
  goBack: () => void;
  goToPrediction: () => void;
}

export const OrderTracking: React.FC<OrderTrackingProps> = ({ orderId, goBack, goToPrediction }) => {
  const order = orders.find((o) => o.id === orderId) || orders[0];
  const mapUrl = "https://images.unsplash.com/photo-1542382257-80dedb725088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbWFwJTIwdmlldyUyMHRvcCUyMGRvd258ZW58MXx8fHwxNzcwNDc1NDA0fDA&ixlib=rb-4.1.0&q=80&w=1080";

  return (
    <div className="bg-gray-50 min-h-full pb-24 relative animate-in slide-in-from-right duration-300">
      {/* Map Header */}
      <div className="h-64 relative w-full bg-gray-200">
        <img src={mapUrl} className="w-full h-full object-cover grayscale-[0.2]" alt="Map View" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent"></div>
        
        {/* Back Button */}
        <button 
          onClick={goBack} 
          className="absolute top-4 left-4 p-2 bg-white rounded-full shadow-md z-10 active:scale-95 transition"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>

        {/* Floating Driver/Vehicle Pin (Mock) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping absolute"></div>
            <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg relative z-10"></div>
        </div>
      </div>

      {/* Order Sheet */}
      <div className="-mt-6 relative z-10 bg-white rounded-t-3xl shadow-lg px-6 py-6 min-h-[calc(100vh-14rem)]">
        <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{order.id}</h2>
            <p className="text-sm text-gray-500">{order.customer}</p>
          </div>
          <div className="text-right">
             <p className="text-2xl font-bold text-blue-600">{order.eta}</p>
             <p className="text-xs text-gray-400 font-medium">ESTIMATED ARRIVAL</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-6 relative mb-8">
            {/* Vertical Line */}
            <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gray-100 z-0"></div>

            <div className="flex gap-4 relative z-10">
                <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center border-2 border-white shadow-sm shrink-0">
                    <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Order Picked Up</h4>
                    <p className="text-xs text-gray-500">10:00 AM • Warehouse A</p>
                </div>
            </div>

            <div className="flex gap-4 relative z-10">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center border-2 border-white shadow-sm shrink-0 animate-pulse">
                    <Clock className="w-4 h-4" />
                </div>
                <div>
                    <h4 className="font-semibold text-gray-800 text-sm">In Transit</h4>
                    <p className="text-xs text-gray-500">Current Status • 5 miles away</p>
                </div>
            </div>

            <div className="flex gap-4 relative z-10 opacity-50">
                <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center border-2 border-white shadow-sm shrink-0">
                    <MapPin className="w-4 h-4" />
                </div>
                <div>
                    <h4 className="font-semibold text-gray-800 text-sm">Delivered</h4>
                    <p className="text-xs text-gray-500">Expected by {order.eta}</p>
                </div>
            </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3 mb-4">
            <button className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-semibold text-gray-700 transition">
                <Phone className="w-4 h-4" /> Call Driver
            </button>
            <button className="flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-semibold text-gray-700 transition">
                <MessageSquare className="w-4 h-4" /> Message
            </button>
        </div>

        <button 
          onClick={goToPrediction}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-200 active:scale-[0.98] transition"
        >
          Predict Delivery Time & Risk
        </button>
      </div>
    </div>
  );
};
