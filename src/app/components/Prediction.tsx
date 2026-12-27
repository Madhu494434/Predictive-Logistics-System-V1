import React from "react";
import { AlertTriangle, TrendingDown, Clock, Info } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { motion } from "motion/react";

const data = [
  { name: 'Completed', value: 75 },
  { name: 'Remaining', value: 25 },
];
const COLORS = ['#2563eb', '#e5e7eb'];

export function Prediction() {
  return (
    <div className="p-6 bg-white min-h-full pb-24">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Delivery Prediction</h2>

      {/* Main ETA Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-xl shadow-blue-200 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-5 rounded-full -ml-10 -mb-10" />
        
        <div className="text-center relative z-10">
            <p className="text-blue-100 font-medium mb-1">Estimated Arrival</p>
            <h1 className="text-5xl font-bold mb-2">2:45 PM</h1>
            <div className="inline-flex items-center bg-blue-500/30 px-3 py-1 rounded-full text-sm backdrop-blur-sm border border-blue-400/30">
                <TrendingDown size={14} className="mr-1.5" />
                <span>On Time (-5m)</span>
            </div>
        </div>
      </div>

      {/* Probability Gauge */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col items-center justify-center relative">
            <div className="h-20 w-full relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="100%"
                        startAngle={180}
                        endAngle={0}
                        innerRadius={35}
                        outerRadius={50}
                        paddingAngle={0}
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute bottom-0 left-0 right-0 text-center -mb-1">
                    <span className="text-xl font-bold text-gray-900">92%</span>
                </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">On-Time Probability</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col items-center justify-center">
             <div className="h-10 w-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-2">
                <AlertTriangle size={20} />
             </div>
             <p className="text-lg font-bold text-gray-900">Low</p>
             <p className="text-xs text-gray-500">Delay Risk</p>
        </div>
      </div>

      {/* AI Insight */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 relative overflow-hidden">
        <div className="flex items-start gap-3 relative z-10">
            <div className="mt-1">
                <div className="h-8 w-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                    <Info size={18} />
                </div>
            </div>
            <div>
                <h3 className="text-indigo-900 font-bold text-sm mb-1">AI Logistics Insight</h3>
                <p className="text-indigo-800 text-sm leading-relaxed">
                    Traffic density on <strong>Highway 99</strong> is decreasing faster than historical averages.
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-indigo-700">
                    <span className="bg-white/60 px-2 py-1 rounded-md">Save 5 mins</span>
                    <span className="bg-white/60 px-2 py-1 rounded-md">Save 1.2 km fuel</span>
                </div>
            </div>
        </div>
      </div>

      {/* Factors List */}
      <div className="mt-6">
        <h3 className="font-bold text-gray-900 mb-3">Influencing Factors</h3>
        <div className="space-y-3">
            {[
                { label: "Weather Conditions", status: "Clear", color: "text-green-600", bg: "bg-green-100" },
                { label: "Traffic Volume", status: "Moderate", color: "text-yellow-600", bg: "bg-yellow-100" },
                { label: "Vehicle Status", status: "Optimal", color: "text-blue-600", bg: "bg-blue-100" },
            ].map((factor, i) => (
                <div key={i} className="flex justify-between items-center p-3 border-b border-gray-100 last:border-0">
                    <span className="text-gray-600 text-sm">{factor.label}</span>
                    <span className={clsx("px-2 py-1 rounded-md text-xs font-medium", factor.bg, factor.color)}>
                        {factor.status}
                    </span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
