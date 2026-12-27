import React, { useState } from "react";
import { Navigation, Clock, Fuel, Zap, Map as MapIcon } from "lucide-react";
import { clsx } from "clsx";
import { motion } from "motion/react";

export function RouteOptimization() {
  const [selectedRoute, setSelectedRoute] = useState(0);

  const routes = [
    {
      id: 0,
      name: "Fastest Route",
      time: "18 min",
      distance: "4.2 km",
      savings: "5 min faster",
      tag: "Recommended",
      color: "blue"
    },
    {
      id: 1,
      name: "Shortest Distance",
      time: "24 min",
      distance: "3.8 km",
      savings: "0.4 km shorter",
      tag: "Eco-Friendly",
      color: "green"
    }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-24">
       {/* Map Area */}
       <div className="flex-1 bg-gray-200 relative w-full overflow-hidden min-h-[40vh]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-70 grayscale-[30%]" />
        
        {/* Mock Route Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-lg" preserveAspectRatio="none">
             {/* Alt Route */}
             <path d="M 50 400 Q 150 300 200 200 T 350 100" stroke="gray" strokeWidth="4" fill="none" strokeDasharray="5,5" className="opacity-60" />
             {/* Main Route */}
             <path d="M 50 400 C 100 350, 150 350, 200 250 S 300 150, 350 100" stroke="#2563eb" strokeWidth="6" fill="none" strokeLinecap="round" />
             
             {/* Pins */}
             <circle cx="50" cy="400" r="8" fill="#2563eb" stroke="white" strokeWidth="3" />
             <circle cx="350" cy="100" r="8" fill="#ef4444" stroke="white" strokeWidth="3" />
        </svg>

        {/* Floating Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button className="bg-white p-2.5 rounded-full shadow-md text-gray-700">
                <Navigation size={20} />
            </button>
            <button className="bg-white p-2.5 rounded-full shadow-md text-gray-700">
                <MapIcon size={20} />
            </button>
        </div>
      </div>

      {/* Routes Selection Panel */}
      <div className="bg-white rounded-t-3xl -mt-6 relative z-10 px-6 pt-6 pb-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
        
        <h2 className="text-xl font-bold text-gray-900 mb-4">Select Route</h2>
        
        <div className="space-y-3 mb-6">
            {routes.map((route, index) => (
                <div 
                    key={route.id}
                    onClick={() => setSelectedRoute(route.id)}
                    className={clsx(
                        "p-4 rounded-xl border-2 cursor-pointer transition-all relative overflow-hidden",
                        selectedRoute === route.id ? "border-blue-600 bg-blue-50" : "border-gray-100 bg-white hover:border-gray-200"
                    )}
                >
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                             <span className={clsx(
                                 "text-sm font-bold",
                                 selectedRoute === route.id ? "text-blue-900" : "text-gray-900"
                             )}>{route.name}</span>
                             {route.tag && (
                                 <span className={clsx(
                                     "text-[10px] px-2 py-0.5 rounded-full font-medium uppercase tracking-wide",
                                     route.color === 'blue' ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                                 )}>
                                     {route.tag}
                                 </span>
                             )}
                        </div>
                        {selectedRoute === route.id && (
                            <div className="h-5 w-5 bg-blue-600 rounded-full flex items-center justify-center">
                                <div className="h-2 w-2 bg-white rounded-full" />
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                            <Clock size={16} />
                            <span>{route.time}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <Fuel size={16} />
                            <span>{route.distance}</span>
                        </div>
                    </div>
                    
                    {route.savings && (
                        <div className="mt-2 text-xs font-medium text-green-600 flex items-center gap-1">
                            <Zap size={12} fill="currentColor" />
                            {route.savings}
                        </div>
                    )}
                </div>
            ))}
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-colors">
            Start Navigation
        </button>
      </div>
    </div>
  );
}
