export type OrdersType = {
  id: string;
  customer: string;
  items: number;
  amount: number;
  paymentStatus: 'Paid' | 'COD';
  receivedStatus: 'delivered' | 'pending' | 'failed' ;
};