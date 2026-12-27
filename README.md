# Predictive Logistics for Last-Mile Delivery

A mobile-first web prototype built with React, TypeScript, and Tailwind CSS that streamlines final-stage delivery operations using AI-driven insights, real-time shipment tracking, and dynamic route optimization.

## Key Features

- **Operations Dashboard:** Displays real-time performance metrics (active orders, on-time percentage, delay risk) alongside quick-action shortcuts.
- **Live Order Tracking:** Tracks individual shipments (e.g., `ORD-7829`) with an interactive map view, step-by-step delivery timeline, and direct driver communication options.
- **Delivery Time Prediction:** Calculates estimated arrival times (ETAs) and evaluates delay risks caused by traffic and weather conditions with actionable AI recommendations.
- **Route Optimization:** Compares **Fastest** and **Eco-Friendly** delivery routes on a map while highlighting potential time savings.
- **Real-Time Alerts:** Centralizes critical notifications for traffic congestion, weather disruptions, and automated route changes.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling & UI Components:** Tailwind CSS, Radix UI, Lucide Icons, Motion
- **Data Visualization:** Recharts

## Project Structure

```text
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   └── BottomNav.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── OrderTracking.tsx
│   │   ├── Prediction.tsx
│   │   ├── RouteOptimization.tsx
│   │   └── Alerts.tsx
│   ├── data.ts
│   └── App.tsx
├── index.html
├── package.json
└── vite.config.ts
