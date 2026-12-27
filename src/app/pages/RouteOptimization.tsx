import React, { useState } from 'react';
import { Navigation, Clock, Zap, MapPin } from 'lucide-react';

export const RouteOptimization: React.FC = () => {
  const [activeRoute, setActiveRoute] = useState<'fastest' | 'eco'>('fastest');
  const mapUrl = "https://images.unsplash.com/photo-1542382257-80dedb725088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwbWFwJTIwdmlldyUyMHRvcCUyMGRvd258ZW58MXx8fHwxNzcwNDc1NDA0fDA&ixlib=rb-4.1.0&q=80&w=1080";

  return (
    <div className="bg-gray-50 h-full relative flex flex-col animate-in fade-in duration-500">
       {/* Map Layer */}
       <div className="flex-1 relative overflow-hidden">
          <img src={mapUrl} className="w-full h-full object-cover" alt="Route Map" />
          
          {/* Mock Route Path Overlay - SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.3))' }}>
              <path 
                d="M 100 150 Q 150 300 250 400 T 350 500" 
                fill="none" 
                stroke={activeRoute === 'fastest' ? '#3b82f6' : '#94a3b8'} 
                strokeWidth="6" 
                strokeLinecap="round"
                className="transition-all duration-300"
              />
              <path 
                d="M 100 150 Q 250 200 300 350 T 350 500" 
                fill="none" 
                stroke={activeRoute === 'eco' ? '#22c55e' : '#cbd5e1'} 
                strokeWidth="6" 
                strokeLinecap="round" 
                strokeDasharray="10,5"
                className="transition-all duration-300"
              />
              {/* Start Point */}
              <circle cx="100" cy="150" r="8" fill="white" stroke="#3b82f6" strokeWidth="4" />
              {/* End Point */}
              <circle cx="350" cy="500" r="8" fill="#ef4444" stroke="white" strokeWidth="2" />
          </svg>

          {/* Floaters */}
          <div className="absolute top-20 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm">
             <div className="text-xs font-bold text-gray-500 uppercase">Traffic Density</div>
             <div className="flex items-center gap-1 mt-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span className="text-sm font-medium text-gray-700">Low</span>
             </div>
          </div>
       </div>

       {/* Bottom Sheet */}
       <div className="bg-white rounded-t-3xl shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.1)] p-6 pb-24 relative z-10 -mt-6">
          <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-6"></div>
          
          <h2 className="text-lg font-bold text-gray-800 mb-4">Route Optimization</h2>

          <div className="space-y-3">
             {/* Fastest Route Card */}
             <div 
                onClick={() => setActiveRoute('fastest')}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex justify-between items-center ${
                    activeRoute === 'fastest' ? 'border-blue-500 bg-blue-50' : 'border-gray-100 bg-white hover:border-blue-200'
                }`}
             >
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activeRoute === 'fastest' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                        <Zap className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="font-bold text-gray-800 text-sm">Fastest Route</div>
                        <div className="text-xs text-gray-500">via Highway 101</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="font-bold text-blue-600">24 min</div>
                    <div className="text-xs text-green-600 font-medium">Save 8 min</div>
                </div>
             </div>

             {/* Eco Route Card */}
             <div 
                onClick={() => setActiveRoute('eco')}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex justify-between items-center ${
                    activeRoute === 'eco' ? 'border-green-500 bg-green-50' : 'border-gray-100 bg-white hover:border-green-200'
                }`}
             >
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activeRoute === 'eco' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                        <Navigation className="w-5 h-5" />
                    </div>
                    <div>
                        <div className="font-bold text-gray-800 text-sm">Alternative Route</div>
                        <div className="text-xs text-gray-500">via Surface Streets</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="font-bold text-gray-700">32 min</div>
                    <div className="text-xs text-gray-400">Less mileage</div>
                </div>
             </div>
          </div>

          <button className="w-full mt-6 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition flex items-center justify-center gap-2">
             <Navigation className="w-4 h-4" /> Start Navigation
          </button>
       </div>
    </div>
  );
};
