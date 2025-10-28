export type TopPagesType = {
  path: string;
  views: number;
  exitRate: number;
  badgeType: string;
};

export type RecentOrderType = {
  id: string;
  date: string;
  product: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  paymentMethod: 'credit-card' | 'pay-pal';
  status: 'completed' | 'processing';
};