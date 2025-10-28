export type OrderListType = {
  id: string;
  createdAt: string;
  customer: string;
  priority: 'normal' | 'high';
  total: number;
  paymentStatus: 'unpaid' | 'paid' | 'refund';
  items: number;
  deliveryNumber: string;
  orderStatus: 'draft'| 'packaging'| 'completed'| 'canceled';
};