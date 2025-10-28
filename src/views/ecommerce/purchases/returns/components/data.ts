import type { StatisticCardType, TableListType } from "@/types";

import avatar2 from '@/assets/images/users/avatar-2.jpg';
import avatar3 from '@/assets/images/users/avatar-3.jpg';
import avatar4 from '@/assets/images/users/avatar-4.jpg';
import avatar5 from '@/assets/images/users/avatar-5.jpg';
import avatar6 from '@/assets/images/users/avatar-6.jpg';
import avatar7 from '@/assets/images/users/avatar-7.jpg';
import avatar8 from '@/assets/images/users/avatar-8.jpg';
import avatar9 from '@/assets/images/users/avatar-9.jpg';
import avatar10 from '@/assets/images/users/avatar-10.jpg';

export const statistics: StatisticCardType[] = [
  {
    title: 'Return Order',
    statistic: 367,
    growth: -6.9,
    icon: 'solar:check-circle-broken',
  },
  {
    title: 'Pending Return Order',
    statistic: 201,
    icon: 'solar:close-circle-broken',
  },
  {
    title: 'Total Customer',
    statistic: 5634,
    growth: 8.9,
    icon: 'solar:user-plus-broken',
  },
  {
    title: 'Return Order Received',
    statistic: 864,
    growth: -9.1,
    icon: 'solar:bag-smile-broken',
  },
];

export const returnList: TableListType[] = [
  {
    id: 'INV2540',
    img: avatar2,
    name: 'Michael A. Miner',
    items: 'T-shirt , Wallet',
    date: '07 Jan, 2023',
    total: 289.00,
    status: 'completed',
  },
  {
    id: 'INV3924',
    img: avatar3,
    name: 'Theresa T. Brose',
    items: 'Golden Dress , Sunglass',
    date: '03 Dec, 2023',
    total: 213.00,
    status: 'completed',
  },
  {
    id: 'INV5032',
    img: avatar4,
    name: 'James L. Erickson',
    items: 'Shoes , Cargo Pent',
    date: '28 Sep, 2023',
    total: 735.00,
    status: 'completed',
  },
  {
    id: 'INV1695',
    img: avatar5,
    name: 'Lily W. Wilson',
    items: 'Watch , T-shirt',
    date: '10 Aug, 2023',
    total: 324.00,
    status: 'pending',
  },
  {
    id: 'INV8473',
    img: avatar6,
    name: 'Sarah M. Brooks',
    items: 'Hand Bag , Watch',
    date: '22 May, 2023',
    total: 153.00,
    status: 'completed',
  },
  {
    id: 'INV2150',
    img: avatar7,
    name: 'Joe K. Hall',
    items: 'Headphone , Dress',
    date: '15 Mar, 2023',
    total: 424.00,
    status: 'pending',
  },
  {
    id: 'INV5636',
    img: avatar8,
    name: 'Ralph Hueber',
    items: 'Headphone',
    date: '19 Dec, 2023',
    total: 521.00,
    status: 'pending',
  },
  {
    id: 'INV2940',
    img: avatar9,
    name: 'Sarah Drescher',
    items: 'Cap , Sunglass , Hand Bag',
    date: '11 Jun, 2023',
    total: 313.00,
    status: 'completed',
  },
  {
    id: 'INV9027',
    img: avatar10,
    name: 'Leonie Meister',
    items: 'Headphone , T-shirt',
    date: '19 Mar, 2023',
    total: 219.00,
    status: 'completed',
  },
]; 