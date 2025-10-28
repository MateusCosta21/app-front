import type { StatisticCardType, TableListType } from "@/types";

export const statistics: StatisticCardType[] = [
  {
    title: 'Total Orders',
    statistic: 472,
    growth: -6.9,
    icon: 'solar:box-broken',
  },
  {
    title: 'Order Items Over Time',
    statistic: 231,
    growth: 13.2,
    icon: 'solar:sort-by-time-broken',
  },
  {
    title: 'Return Order',
    statistic: 367,
    growth: 2.1,
    icon: 'solar:bag-cross-broken',
  },
  {
    title: 'Fulfilled Orders Over Time',
    statistic: 123,
    growth: -3.1,
    icon: 'solar:bag-smile-broken',
  },
];

export const orderList: TableListType[] = [
  {
    name: 'Michael A. Miner',
    email: 'michaelminer@dayrep.com',
    date: '07 Jan, 2023',
    total: 289.00,
    status: 'completed',
  },
  {
    name: 'Theresa T. Brose',
    email: 'theresbrosea@dayrep.com',
    date: '03 Dec, 2023',
    total: 213.00,
    status: 'cancel',
  },
  {
    name: 'James L. Erickson',
    email: 'walterlcalabre@jourrapide.com',
    date: '28 Sep, 2023',
    total: 735.00,
    status: 'completed',
  },
  {
    name: 'Lily W. Wilson',
    email: 'olivehmize@rhyta.com',
    date: '10 Aug, 2023',
    total: 324.00,
    status: 'pending',
  },
  {
    name: 'Sarah M. Brooks',
    email: 'christasardina@dayrep.com',
    date: '22 May, 2023',
    total: 153.00,
    status: 'completed',
  },
  {
    name: 'Joe K. Hall',
    email: 'darrenwrivera@dayrep.com',
    date: '15 Mar, 2023',
    total: 424.00,
    status: 'cancel',
  },
  {
    name: 'Ralph Hueber',
    email: 'robertvleavitt@dayrep.com',
    date: '19 Dec, 2023',
    total: 521.00,
    status: 'pending',
  },
  {
    name: 'Sarah Drescher',
    email: 'lydiajanderson@dayrep.com',
    date: '11 Jun, 2023',
    total: 313.00,
    status: 'completed',
  },
  {
    name: 'Leonie Meister',
    email: 'leonie@dayrep.com',
    date: '19 Mar, 2023',
    total: 219.00,
    status: 'cancel',
  }
];
