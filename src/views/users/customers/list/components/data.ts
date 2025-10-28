import { currency } from "@/helpers/constants";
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
    title: 'All Customers',
    statistic: 22.63,
    growth: 34.4,
    icon: 'solar:users-group-two-rounded-bold-duotone',
    prefix: '+',
    suffix: 'k'
  },
  {
    title: 'Orders',
    statistic: 4.5,
    growth: -8.1,
    icon: 'solar:box-bold-duotone',
    prefix: '+',
    suffix: 'k'
  },
  {
    title: 'Services Request',
    statistic: 1.03,
    growth: 12.6,
    icon: 'solar:headphones-round-sound-bold-duotone',
    prefix: '+',
    suffix: 'k'
  },
  {
    title: 'Invoice & Payment',
    statistic: 38908.00,
    growth: 45.9,
    icon: 'solar:bill-list-bold-duotone',
    prefix: currency,
  },
];

export const customersList: TableListType[] = [
  {
    id: 'INV2540',
    name: 'Michael A. Miner',
    img: avatar2,
    status: 'completed',
    total: 4521,
    due: 8901,
    date: '07 Jan, 2023',
    paymentMethod: 'mastercard',
  },
  {
    id: 'INV3924',
    name: 'Theresa T. Brose',
    img: avatar3,
    status: 'cancel',
    total: 7836,
    due: 9902,
    date: '03 Dec, 2023',
    paymentMethod: 'visa',
  },
  {
    id: 'INV5032',
    name: 'James L. Erickson',
    img: avatar4,
    status: 'completed',
    total: 1347,
    due: 6718,
    date: '28 Sep, 2023',
    paymentMethod: 'paypal',
  },
  {
    id: 'INV1695',
    name: 'Lily W. Wilson',
    img: avatar5,
    status: 'pending',
    total: 9457,
    due: 3928,
    date: '10 Aug, 2023',
    paymentMethod: 'mastercard',
  },
  {
    id: 'INV8473',
    name: 'Sarah M. Brooks',
    img: avatar6,
    status: 'cancel',
    total: 4214,
    due: 9814,
    date: '22 May, 2023',
    paymentMethod: 'visa',
  },
  {
    id: 'INV2150',
    name: 'Joe K. Hall',
    img: avatar7,
    status: 'completed',
    total: 2513,
    due: 5891,
    date: '15 Mar, 2023',
    paymentMethod: 'paypal',
  },
  {
    id: 'INV5636',
    name: 'Ralph Hueber',
    img: avatar8,
    status: 'completed',
    total: 3103,
    due: 8415,
    date: '15 Mar, 2023',
    paymentMethod: 'visa',
  },
  {
    id: 'INV2940',
    name: 'Sarah Drescher',
    img: avatar9,
    status: 'completed',
    total: 2416,
    due: 7715,
    date: '15 Mar, 2023',
    paymentMethod: 'mastercard',
  },
  {
    id: 'INV9027',
    name: 'Leonie Meister',
    img: avatar10,
    status: 'pending',
    total: 1367,
    due: 3651,
    date: '15 Mar, 2023',
    paymentMethod: 'paypal',
  },
];