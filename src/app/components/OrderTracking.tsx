import React from "react";
import { CheckCircle2, Circle, Truck, MapPin, Phone, MessageSquare } from "lucide-react";
import { motion } from "motion/react";
import { clsx } from "clsx";

export function OrderTracking() {
  const steps = [
    { title: "Order Placed", time: "09:30 AM", completed: true },
    { title: "Processed", time: "10:15 AM", completed: true },
    { title: "Picked Up", time: "11:45 AM", completed: true },
    { title: "In Transit", time: "In Progress", completed: false, active: true },
    { title: "Delivered", time: "Est. 02:45 PM", completed: false },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-24">
      {/* Map Placeholder */}
      <div className="h-1/3 bg-gray-200 relative w-full overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-80" />
        <div className="absolute inset-0 bg-blue-900/10" />
        <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-sm flex justify-between items-center">
            <div>
                <p className="text-xs text-gray-500 font-medium">Next Stop</p>
                <p className="text-sm font-bold text-gray-900">4582 Main St, Seattle</p>
            </div>
            <div className="bg-blue-600 text-white p-2 rounded-lg">
                <Truck size={18} />
            </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 -mt-4 bg-white rounded-t-3xl relative z-10 px-6 pt-8 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex justify-between items-start mb-8">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Order #2042</h2>
                <p className="text-gray-500 text-sm">Amazon Logistics</p>
            </div>
            <div className="flex gap-2">
                <button className="h-10 w-10 border border-gray-200 rounded-full flex items-center justify-center text-gray-600">
                    <MessageSquare size={18} />
                </button>
                <button className="h-10 w-10 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-200">
                    <Phone size={18} />
                </button>
            </div>
        </div>

        {/* Timeline */}
        <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-3.5 top-2 bottom-4 w-0.5 bg-gray-200" />

            <div className="space-y-8">
                {steps.map((step, index) => (
                    <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        key={index} 
                        className="relative flex items-start pl-10"
                    >
                        <div className={clsx(
                            "absolute left-0 top-0.5 z-10 rounded-full border-4 border-white",
                            step.completed ? "bg-green-500 text-white" : step.active ? "bg-blue-600 h-7 w-7 -left-0.5 shadow-lg shadow-blue-200 animate-pulse" : "bg-gray-300 h-3 w-3 left-1.5 mt-1.5"
                        )}>
                            {step.completed && <CheckCircle2 size={20} className="fill-green-500 text-white" />}
                            {/* Visual hack for active dot */}
                        </div>

                        <div className="flex-1">
                            <h4 className={clsx(
                                "font-semibold text-sm",
                                step.active ? "text-blue-600" : step.completed ? "text-gray-900" : "text-gray-400"
                            )}>
                                {step.title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-0.5">{step.time}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
