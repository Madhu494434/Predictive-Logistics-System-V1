import React from 'react';
import { ChevronLeft, Brain, AlertTriangle, TrendingUp, Info } from 'lucide-react';
import { orders } from '../data';

interface PredictionProps {
  orderId: string | null;
  goBack: () => void;
}

export const Prediction: React.FC<PredictionProps> = ({ orderId, goBack }) => {
  const order = orders.find((o) => o.id === orderId) || orders[0];
  const isHighRisk = order.risk === 'High';

  return (
    <div className="bg-slate-50 min-h-full p-4 pb-24 animate-in zoom-in-95 duration-300">
      <div className="flex items-center gap-2 mb-6">
        <button onClick={goBack} className="p-2 -ml-2 text-gray-600 hover:bg-gray-200 rounded-full">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-slate-800">AI Prediction</h1>
      </div>

      {/* Main AI Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
            <Brain className="w-6 h-6" />
          </div>
          <div>
             <h2 className="font-bold text-slate-800">Logistics AI</h2>
             <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Analysis Complete</p>
          </div>
        </div>

        <div className="text-center mb-8">
            <span className="text-sm text-gray-500 font-medium block mb-1">Predicted Delivery</span>
            <div className="text-5xl font-black text-slate-800 tracking-tight mb-2">
                {order.eta}
                <span className="text-lg text-gray-400 font-normal ml-1">PM</span>
            </div>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                isHighRisk ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
            }`}>
                {isHighRisk ? <AlertTriangle className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                {isHighRisk ? 'High Delay Risk' : 'On Track'}
            </div>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
            <h3 className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4 text-blue-500" />
                Insight
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
                {isHighRisk 
                    ? "Current traffic patterns on Main St. suggest a 20-minute delay. Weather conditions may further impact speed." 
                    : "Traffic is flowing smoothly. The driver is ahead of schedule with no predicted interruptions."}
            </p>
        </div>
      </div>

      {/* Factors Grid */}
      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide mb-3 pl-1">Risk Factors</h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <div className="text-gray-400 text-xs font-medium mb-1">Traffic</div>
            <div className="font-bold text-slate-800">Heavy</div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-red-500 h-full rounded-full" style={{ width: '80%' }}></div>
            </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <div className="text-gray-400 text-xs font-medium mb-1">Weather</div>
            <div className="font-bold text-slate-800">Clear</div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-green-500 h-full rounded-full" style={{ width: '10%' }}></div>
            </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <div className="text-gray-400 text-xs font-medium mb-1">Vehicle Status</div>
            <div className="font-bold text-slate-800">Good</div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: '5%' }}></div>
            </div>
        </div>
         <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <div className="text-gray-400 text-xs font-medium mb-1">Route Efficiency</div>
            <div className="font-bold text-slate-800">85%</div>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-indigo-500 h-full rounded-full" style={{ width: '85%' }}></div>
            </div>
        </div>
      </div>
    </div>
  );
};
