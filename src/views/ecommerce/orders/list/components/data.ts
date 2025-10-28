import type { StatisticCardType } from "@/types";
import type { OrderListType } from "@/views/ecommerce/orders/list/components/types";

export const statistics: StatisticCardType[] = [
  {
    icon: 'solar:chat-round-money-broken',
    title: 'Payment Refund',
    statistic: 490
  },
  {
    icon: 'solar:cart-cross-broken',
    title: 'Order Cancel',
    statistic: 241
  },
  {
    icon: 'solar:box-broken',
    title: 'Order Shipped',
    statistic: 630
  },
  {
    icon: 'solar:tram-broken',
    title: 'Order Delivering',
    statistic: 170
  },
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
  },
];

export const orderList: OrderListType[] = [
  {
    id: '583488/80',
    createdAt: 'Apr 23 , 2024',
    customer: 'Gail C. Anderson',
    priority: 'normal',
    total: 1230.00,
    paymentStatus: 'unpaid',
    items: 4,
    deliveryNumber: '-',
    orderStatus: 'draft'
  },
  {
    id: '456754/80',
    createdAt: 'Apr 20 , 2024',
    customer: 'Jung S. Ayala',
    priority: 'normal',
    total: 987.00,
    paymentStatus: 'paid',
    items: 2,
    deliveryNumber: '-',
    orderStatus: 'packaging'
  },
  {
    id: '578246/80',
    createdAt: 'Apr 19 , 2024',
    customer: 'David A. Arnold',
    priority: 'high',
    total: 1478.00,
    paymentStatus: 'paid',
    items: 5,
    deliveryNumber: '#D-57837678',
    orderStatus: 'completed'
  },
  {
    id: '348930/80',
    createdAt: 'Apr 04 , 2024',
    customer: 'Cecile D. Gordon',
    priority: 'normal',
    total: 720.00,
    paymentStatus: 'refund',
    items: 4,
    deliveryNumber: '-',
    orderStatus: 'canceled'
  },
  {
    id: '391367/80',
    createdAt: 'Apr 02 , 2024',
    customer: 'William Moreno',
    priority: 'normal',
    total: 1909.00,
    paymentStatus: 'paid',
    items: 6,
    deliveryNumber: '#D-89734235',
    orderStatus: 'completed'
  },
  {
    id: '930447/80',
    createdAt: 'March 28 , 2024',
    customer: 'Alphonse Roy',
    priority: 'high',
    total: 879.00,
    paymentStatus: 'paid',
    items: 4,
    deliveryNumber: '#D-35227268',
    orderStatus: 'completed'
  },
  {
    id: '462397/80',
    createdAt: 'March 20 , 2024',
    customer: 'Pierpont Marleau',
    priority: 'high',
    total: 1230.00,
    paymentStatus: 'refund',
    items: 2,
    deliveryNumber: '-',
    orderStatus: 'canceled'
  },
  {
    id: '472356/80',
    createdAt: 'March 12 , 2024',
    customer: 'Madeleine Gervais',
    priority: 'normal',
    total: 1264.00,
    paymentStatus: 'paid',
    items: 3,
    deliveryNumber: '#D-74922656',
    orderStatus: 'completed'
  },
  {
    id: '448226/80',
    createdAt: 'March 02 , 2024',
    customer: 'Satordi Gaillou',
    priority: 'high',
    total: 1787.00,
    paymentStatus: 'paid',
    items: 4,
    deliveryNumber: '-',
    orderStatus: 'packaging'
  },
];