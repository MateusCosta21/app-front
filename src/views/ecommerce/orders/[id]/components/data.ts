import type { ProductType } from "@/views/ecommerce/orders/[id]/components/types";

import product1 from "@/assets/images/product/p-1.png";
import product5 from "@/assets/images/product/p-5.png";
import product8 from "@/assets/images/product/p-8.png";
import product10 from "@/assets/images/product/p-10.png";

export const productList: ProductType[] = [
  {
    name: 'Men Black Slim Fit T-shirt',
    img: product1,
    size: 'M',
    status: 'ready',
    quantity: 1,
    price: 80.00,
    text: 3.00,
    amount: 83.00,
  },
  {
    name: 'Dark Green Cargo Pent',
    img: product5,
    size: 'M',
    status: 'packaging',
    quantity: 3,
    price: 330.00,
    text: 4.00,
    amount: 334.00,
  },
  {
    name: 'Men Dark Brown Wallet',
    img: product8,
    size: 'S',
    status: 'ready',
    quantity: 1,
    price: 132.00,
    text: 5.00,
    amount: 137.00,
  },
  {
    name: `Kid's Yellow T-shirt`,
    img: product10,
    size: 'S',
    status: 'packaging',
    quantity: 2,
    price: 220.00,
    text: 3.00,
    amount: 223.00,
  },
];