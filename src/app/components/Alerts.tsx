import React from "react";
import { AlertCircle, CloudRain, Construction, MapPin, X } from "lucide-react";
import { clsx } from "clsx";

export function Alerts() {
  const alerts = [
    {
      id: 1,
      type: "Traffic",
      title: "Heavy Traffic on I-95",
      description: "Accident reported at Exit 42. Expect 20 min delays.",
      severity: "high",
      time: "10 mins ago",
      icon: AlertCircle
    },
    {
      id: 2,
      type: "Weather",
      title: "Rain Expected",
      description: "Heavy rain forecast for 4:00 PM in Downtown area.",
      severity: "medium",
      time: "1 hour ago",
      icon: CloudRain
    },
    {
      id: 3,
      type: "Route",
      title: "Road Work",
      description: "Construction on 5th Ave. Lane closure.",
      severity: "low",
      time: "2 hours ago",
      icon: Construction
    },
    {
      id: 4,
      type: "System",
      title: "New Pick-up Added",
      description: "Order #2201 added to your queue.",
      severity: "info",
      time: "3 hours ago",
      icon: MapPin
    }
  ];

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-50 border-red-100 text-red-900";
      case "medium":
        return "bg-orange-50 border-orange-100 text-orange-900";
      case "low":
        return "bg-yellow-50 border-yellow-100 text-yellow-900";
      default:
        return "bg-blue-50 border-blue-100 text-blue-900";
    }
  };

  const getIconStyles = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-600";
      case "medium":
        return "bg-orange-100 text-orange-600";
      case "low":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-blue-100 text-blue-600";
    }
  };

  return (
    <div className="p-4 bg-gray-50 min-h-full pb-24">
      <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Alerts</h1>
          <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full">3 New</span>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={clsx(
              "p-4 rounded-xl border relative overflow-hidden shadow-sm bg-white"
            )}>
              <div className={clsx("absolute left-0 top-0 bottom-0 w-1", 
                  alert.severity === 'high' ? "bg-red-500" :
                  alert.severity === 'medium' ? "bg-orange-500" :
                  alert.severity === 'low' ? "bg-yellow-500" : "bg-blue-500"
              )} />
              
              <div className="flex gap-4">
                  <div className={clsx("h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1", getIconStyles(alert.severity))}>
                      <alert.icon size={20} />
                  </div>
                  <div className="flex-1">
                      <div className="flex justify-between items-start">
                          <h3 className="font-bold text-gray-900 text-sm">{alert.title}</h3>
                          <span className="text-xs text-gray-400">{alert.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                          {alert.description}
                      </p>
                      {alert.severity === 'high' && (
                          <button className="mt-3 text-xs font-bold text-red-600 border border-red-200 bg-red-50 px-3 py-2 rounded-lg">
                              Reroute Now
                          </button>
                      )}
                  </div>
              </div>
          </div>
        ))}
      </div>
    </div>
  );
}
