export type UserType = {
  id: string;
  name: string;
  image: string;
  email: string;
  phone: string;
  address: string;
  activityStatus: 'typing' | 'online' | 'offline';
  compony: string;
  position: string;
  languages: string[];
  location: string;
  hasRequested?: boolean;
  message?: string;
  time: Date;
  status?: string;
  mutualCount: number;
};

export type WarehouseType = {
  id: string;
  name: string;
  user?: UserType;
  manager: string;
  location: string;
  contactNumber: string;
  stock: {
    available: number,
    shipping: number,
  },
  revenue: number;
};