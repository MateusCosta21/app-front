import type { StatisticCardType } from "@/types";
import type { WarehouseType } from "@/views/ecommerce/inventory/warehouse/components/types";

export const statistics: StatisticCardType[] = [
  {
    icon: 'solar:box-broken',
    title: 'Total Product Items',
    statistic: 3521
  },
  {
    icon: 'solar:reorder-broken',
    title: 'In Stock Product',
    statistic: 1311
  },
  {
    icon: 'solar:bag-cross-broken',
    title: 'Out Of Stock Product',
    statistic: 231
  },
  {
    icon: 'solar:users-group-two-rounded-broken',
    title: 'Total Visited Customer',
    statistic: 2334
  }
];

export const warehouseData: WarehouseType[] = [
  {
    id: '#WH-001',
    name: 'Central Fulfillment',
    location: '123 Commerce St, NY ',
    manager: 'John Doe',
    contactNumber: '+1 (555) 123-4567',
    stock: {
      available: 6490,
      shipping: 3022,
    },
    revenue: 25737,
  },
  {
    id: '#WH-002',
    name: 'East Coast Hub',
    location: '456 Market Ave, NY',
    manager: 'Jane Smith',
    contactNumber: '+1 (555) 234-5678',
    stock: {
      available: 7362,
      shipping: 4253,
    },
    revenue: 67351,
  },
  {
    id: '#WH-003',
    name: 'West Coast Depot',
    location: '789 Trade Blvd, CA',
    manager: 'Richard Roe',
    contactNumber: '+1 (555) 345-6789',
    stock: {
      available: 8842,
      shipping: 3221,
    },
    revenue: 45865,
  },
  {
    id: '#WH-004',
    name: 'Southern Distribution',
    location: '101 Supply Rd, TX',
    manager: 'Alice Johnson',
    contactNumber: '+1 (555) 456-7890',
    stock: {
      available: 5463,
      shipping: 2100,
    },
    revenue: 54655,
  },
  {
    id: '#WH-005',
    name: 'Northern Fulfillment',
    location: '202 Logistics Ln, IL',
    manager: 'Michael Brown',
    contactNumber: '+1 (555) 567-8901',
    stock: {
      available: 12643,
      shipping: 7008,
    },
    revenue: 92533,
  },
  {
    id: '#WH-006',
    name: 'Midwest Center',
    location: '303 Central St, MO ',
    manager: 'Emily Davis',
    contactNumber: '+1 (555) 678-9012',
    stock: {
      available: 7553,
      shipping: 5600,
    },
    revenue: 43898,
  },
  {
    id: '#WH-007',
    name: 'Southeast Storage',
    location: '404 Storage Dr, FL',
    manager: 'William Green',
    contactNumber: '+1 (555) 789-0123',
    stock: {
      available: 9381,
      shipping: 5343,
    },
    revenue: 76909,
  },
  {
    id: '#WH-008',
    name: 'Northwest Hub',
    location: '505 Commerce Pl, WA',
    manager: 'Jessica White',
    contactNumber: '+1 (555) 890-1234',
    stock: {
      available: 6500,
      shipping: 3453,
    },
    revenue: 32765,
  },
  {
    id: '#WH-009',
    name: 'Southwest Fulfillment',
    location: '606 Trade Ave, AZ',
    manager: 'Christopher Black',
    contactNumber: '+1 (555) 901-2345',
    stock: {
      available: 7555,
      shipping: 9000,
    },
    revenue: 67565,
  },
  {
    id: '#WH-010',
    name: 'Northeast Depot',
    location: '707 Distribution Rd, MA',
    manager: 'Patricia Clark',
    contactNumber: '+1 (555) 012-3456',
    stock: {
      available: 5499,
      shipping: 3433,
    },
    revenue: 43765,
  },
];