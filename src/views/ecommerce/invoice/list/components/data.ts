import type { StatisticCardType, TableListType } from "@/types";

import avatar2 from '@/assets/images/users/avatar-2.jpg'
import avatar3 from '@/assets/images/users/avatar-3.jpg'
import avatar4 from '@/assets/images/users/avatar-4.jpg'
import avatar5 from '@/assets/images/users/avatar-5.jpg'
import avatar6 from '@/assets/images/users/avatar-6.jpg'
import avatar7 from '@/assets/images/users/avatar-7.jpg'
import avatar8 from '@/assets/images/users/avatar-8.jpg'
import avatar9 from '@/assets/images/users/avatar-9.jpg'
import avatar10 from '@/assets/images/users/avatar-10.jpg'


export const statistics: StatisticCardType[] = [
  {
    title: 'Total Invoice',
    statistic: 2310,
    icon: 'solar:bill-list-bold-duotone',
  },
  {
    title: 'Pending Invoice',
    statistic: 1000,
    icon: 'solar:bill-cross-bold-duotone',
  },
  {
    title: 'Paid Invoice',
    statistic: 1310,
    icon: 'solar:bill-check-bold-duotone',
  },
  {
    title: 'Inactive Invoice',
    statistic: 1243,
    icon: 'solar:bill-bold-duotone',
  },
];

export const invoiceList: TableListType[] = [
  {
    id: 'INV2540',
    img: avatar2,
    name: 'Michael A. Miner',
    date: '07 Jan, 2023',
    total: 452,
    paymentMethod: 'mastercard',
    status: 'completed'
  },
  {
    id: 'INV3924',
    img: avatar3,
    name: 'Theresa T. Brose',
    date: '03 Dec, 2023',
    total: 783,
    paymentMethod: 'visa',
    status: 'cancel'
  },
  {
    id: 'INV5032',
    img: avatar4,
    name: 'James L. Erickson',
    date: '28 Sep, 2023',
    total: 134,
    paymentMethod: 'paypal',
    status: 'completed'
  },
  {
    id: 'INV1695',
    img: avatar5,
    name: 'Lily W. Wilson',
    date: '10 Aug, 2023',
    total: 945,
    paymentMethod: 'mastercard',
    status: 'pending'
  },
  {
    id: 'INV8473',
    img: avatar6,
    name: 'Sarah M. Brooks',
    date: '22 May, 2023',
    total: 421,
    paymentMethod: 'visa',
    status: 'cancel'
  },
  {
    id: 'INV2150',
    img: avatar7,
    name: 'Joe K. Hall',
    date: '15 Mar, 2023',
    total: 251,
    paymentMethod: 'paypal',
    status: 'completed'
  },
  {
    id: 'INV5636',
    img: avatar8,
    name: 'Ralph Hueber',
    date: '15 Mar, 2023',
    total: 310,
    paymentMethod: 'visa',
    status: 'completed'
  },
  {
    id: 'INV2940',
    img: avatar9,
    name: 'Sarah Drescher',
    date: '15 Mar, 2023',
    total: 241,
    paymentMethod: 'mastercard',
    status: 'completed'
  },
  {
    id: 'INV9027',
    img: avatar10,
    name: 'Leonie Meister',
    date: '15 Mar, 2023',
    total: 136,
    paymentMethod: 'paypal',
    status: 'pending'
  },
];
