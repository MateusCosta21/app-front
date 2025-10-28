import type { StatisticCardType } from "@/types";
import type { OrdersType } from "@/views/ecommerce/inventory/orders/components/types";

export const statistics: StatisticCardType[] = [
  {
    icon: 'solar:clipboard-remove-broken',
    title: 'Pending Review',
    statistic: 210
  },
  {
    icon: 'solar:clock-circle-broken',
    title: 'Pending Payment',
    statistic: 608
  },
  {
    icon: 'solar:clipboard-check-broken',
    title: 'Delivered',
    statistic: 200
  },
  {
    icon: 'solar:inbox-line-broken',
    title: 'In Progress',
    statistic: 656
  }
];

export const orders: OrdersType[] = [
  {
    id: '583488/80',
    customer: 'Michael A. Miner',
    items: 3,
    amount: 289,
    paymentStatus: 'Paid',
    receivedStatus: 'delivered',
  },
  {
    id: '456754/80',
    customer: 'Theresa T. Brose',
    items: 5,
    amount: 213,
    paymentStatus: 'COD',
    receivedStatus: 'failed',
  },
  {
    id: '578246/80',
    customer: ' Cecile D. Gordon',
    items: 3,
    amount: 735,
    paymentStatus: 'Paid',
    receivedStatus: 'delivered',
  },
  {
    id: '348930/80',
    customer: 'William Moreno',
    items: 2,
    amount: 324,
    paymentStatus: 'COD',
    receivedStatus: 'pending',
  },
  {
    id: '391367/80',
    customer: 'Sarah M. Brooks',
    items: 7,
    amount: 153,
    paymentStatus: 'COD',
    receivedStatus: 'delivered',
  },
  {
    id: '930447/80',
    customer: 'Joe K. Hall',
    items: 2,
    amount: 424,
    paymentStatus: 'Paid',
    receivedStatus: 'failed',
  },
  {
    id: '462397/80',
    customer: 'Ralph Hueber',
    items: 1,
    amount: 521,
    paymentStatus: 'Paid',
    receivedStatus: 'pending',
  },
  {
    id: '472356/80',
    customer: 'Sarah Drescher',
    items: 4,
    amount: 313,
    paymentStatus: 'COD',
    receivedStatus: 'delivered',
  },
  {
    id: '448226/80',
    customer: 'Leonie Meister',
    items: 6,
    amount: 219,
    paymentStatus: 'COD',
    receivedStatus: 'failed',
  },
];