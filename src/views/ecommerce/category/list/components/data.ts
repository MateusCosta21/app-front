import { currency } from "@/helpers/constants";
import type { CategoryType, WidgetsDataType } from '@/views/ecommerce/category/list/components/types';

import product1 from '@/assets/images/product/p-1.png';
import product2 from '@/assets/images/product/p-2.png';
import product4 from '@/assets/images/product/p-4.png';
import product6 from '@/assets/images/product/p-6.png';
import product7 from '@/assets/images/product/p-7.png';
import product8 from '@/assets/images/product/p-8.png';
import product9 from '@/assets/images/product/p-9.png';
import product11 from '@/assets/images/product/p-11.png';

export const widgetsData: WidgetsDataType[] = [
  {
    img: product1,
    title: 'Fashion Categories',
    background: 'secondary'
  },
  {
    img: product6,
    title: 'Electronics Headphone',
    background: 'primary'
  },
  {
    img: product7,
    title: 'Foot Wares',
    background: 'warning'
  },
  {
    img: product9,
    title: 'Eye Ware & Sunglass',
    background: 'info'
  },
];

export const categoryList: CategoryType[] = [
  {
    id: 'FS16276',
    img: product1,
    categories: `Fashion Men , Women & Kid's`,
    price: `${currency}80 to ${currency}400`,
    createBy: 'seller',
    stock: 46233,
  },
  {
    id: 'HB73029',
    img: product2,
    categories: 'Women Hand Bag',
    price: `${currency}120 to ${currency}500`,
    createBy: 'admin',
    stock: 2739,
  },
  {
    id: 'CH492-9',
    img: product4,
    categories: 'Cap and Hat',
    price: `${currency}50 to ${currency}200`,
    createBy: 'admin',
    stock: 1829,
  },
  {
    id: 'EC23818',
    img: product6,
    categories: 'Electronics Headphone',
    price: `${currency}100 to ${currency}700`,
    createBy: 'seller',
    stock: 1902,
  },
  {
    id: 'FW11009',
    img: product7,
    categories: 'Foot Wares',
    price: `${currency}70 to ${currency}400`,
    createBy: 'seller',
    stock: 2733,
  },
  {
    id: 'WL38299',
    img: product8,
    categories: 'Wallet Categories',
    price: `${currency}120 to ${currency}300`,
    createBy: 'admin',
    stock: 890,
  },
  {
    id: 'SM37817',
    img: product11,
    categories: 'Electronics Watch',
    price: `${currency}60 to ${currency}400`,
    createBy: 'seller',
    stock: 250,
  },
  {
    id: 'EG37878',
    img: product9,
    categories: 'Eye Ware & Sunglass',
    price: `${currency}70 to ${currency}500`,
    createBy: 'admin',
    stock: 1900,
  },
];