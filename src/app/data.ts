import { Truck, MapPin, Clock, AlertTriangle, CheckCircle, Package, TrendingUp } from 'lucide-react';

export type Order = {
  id: string;
  customer: string;
  address: string;
  status: 'In Transit' | 'Delivered' | 'Pending' | 'Delayed';
  eta: string;
  risk: 'Low' | 'Medium' | 'High';
};

export const orders: Order[] = [
  {
    id: 'ORD-7829',
    customer: 'Tech Solutions Inc.',
    address: '124 Innovation Dr, Tech Park',
    status: 'In Transit',
    eta: '14:30',
    risk: 'Low',
  },
  {
    id: 'ORD-9921',
    customer: 'Green Grocers',
    address: '88 Market St, Downtown',
    status: 'Delayed',
    eta: '16:45',
    risk: 'High',
  },
  {
    id: 'ORD-3321',
    customer: 'Alice Smith',
    address: '45 Maple Ave, Suburbia',
    status: 'Pending',
    eta: '10:00 (Tomorrow)',
    risk: 'Medium',
  },
  {
    id: 'ORD-1120',
    customer: 'Bob Jones',
    address: '22 Oak Ln, Westside',
    status: 'Delivered',
    eta: '11:15',
    risk: 'Low',
  },
];

export const alerts = [
  {
    id: 1,
    type: 'Traffic',
    message: 'Heavy congestion on I-95 South. Delay expected: 15 mins.',
    time: '10 mins ago',
    icon: Truck,
    color: 'text-amber-500',
    bg: 'bg-amber-100',
  },
  {
    id: 2,
    type: 'Weather',
    message: 'Rainstorm warning in Sector 4. Drive carefully.',
    time: '30 mins ago',
    icon: AlertTriangle,
    color: 'text-blue-500',
    bg: 'bg-blue-100',
  },
  {
    id: 3,
    type: 'Route',
    message: 'Route optimized for ORD-9921 to save 8 mins.',
    time: '1 hour ago',
    icon: TrendingUp,
    color: 'text-green-500',
    bg: 'bg-green-100',
  },
];
