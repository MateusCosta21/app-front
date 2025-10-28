import type { SellerType } from "./types";

import zara from '@/assets/images/seller/zara.svg';
import rolex from '@/assets/images/seller/rolex.svg';
import dyson from '@/assets/images/seller/dyson.svg';
import gopro from '@/assets/images/seller/gopro.svg';
import hm from '@/assets/images/seller/h&m.svg';
import huawei from '@/assets/images/seller/huawei.svg';
import nike from '@/assets/images/seller/nike.svg';
import thenorthface from '@/assets/images/seller/thenorthface.svg';

export const sellers: SellerType[] = [
  {
    company: "ZARA International",
    category: "Fashion",
    subCategory: 'Fashion',
    website: "www.zarafashion.co",
    rating: 4.5,
    reviews: 3.5,
    address: "4604, Philli Lane Kiowa IN 47404",
    email: "zarafashionworld@dayrep.com",
    phone: "+243 812-801-9335",
    revenue: 200,
    progress: 80,
    stock: 865,
    sells: 4.5,
    clients: 2,
    image: zara
  },
  {
    company: "Rolex Watches",
    category: "Watch",
    subCategory: 'Watches',
    website: "www.rolexwatch.co",
    rating: 4.5,
    reviews: 1.2,
    address: "1678 Avenue Milwaukee, WI 53202",
    email: "rolexwatches@dayrep.com",
    phone: "+243 262-223-1464",
    revenue: 349,
    progress: 60,
    stock: 261,
    sells: 2.9,
    clients: 1.4,
    image: rolex
  },
  {
    company: "Dyson Machinery",
    category: "Electronics",
    subCategory: 'Electronics',
    website: "www.dysonmachine.co",
    rating: 4.1,
    reviews: 3.7,
    address: "23 Cubbine Road GHOOLI WA 6426",
    email: "dysonmachine@dayrep.com",
    phone: "+81(08) 9059 8047",
    revenue: 545,
    progress: 90,
    stock: 781,
    sells: 5.3,
    clients: 3.1,
    image: dyson
  },
  {
    company: "GoPro Camera",
    category: "Electronics",
    subCategory: 'Camera',
    website: "www.goprocamera.co",
    rating: 4.3,
    reviews: 7.2,
    address: "5 Gaffney Street MIDDLE PARK VIC 3206",
    email: "goprocamera@dayrep.com",
    phone: "+81(08) 6727 4227",
    revenue: 465,
    progress: 40,
    stock: 890,
    sells: 10.6,
    clients: 6.3,
    image: gopro
  },
  {
    company: "H&M",
    category: "Fashion",
    subCategory: 'Fashion',
    website: "www.h&mfashion.co",
    rating: 4.3,
    reviews: 15.3,
    address: "1697 Bay Street Toronto, ON M5J 2R8",
    email: "h&mfashion@dayrep.com",
    phone: "+81(07) 4049 2261",
    revenue: 800,
    progress: 90,
    stock: 1309,
    sells: 21.6,
    clients: 8.1,
    image: hm
  },
  {
    company: "Huawei Phone",
    category: "Electronics",
    subCategory: 'Phone',
    website: "www.huaweiphone.co",
    rating: 4.1,
    reviews: 8.2,
    address: "2182 Blanshard Victoria, BC V8W 2H9",
    email: "huaweiphone@dayrep.com",
    phone: "+81(07) 250-356-8142",
    revenue: 379,
    progress: 40,
    stock: 356,
    sells: 4.0,
    clients: 6.3,
    image: huawei
  },
  {
    company: "Nike Clothings",
    category: "Fashion",
    subCategory: 'Clothings',
    website: "www.nikebrand.co",
    rating: 4.5,
    reviews: 18.9,
    address: "2113 Eglinton Avenue Toronto 1A6",
    email: "nikefashion@dayrep.com",
    phone: "+81(07) 647-405-3676",
    revenue: 890,
    progress: 70,
    stock: 12,
    sells: 19.0,
    clients: 16.0,
    image: nike
  },
  {
    company: "The North Face",
    category: "Fashion",
    subCategory: 'Clothings',
    website: "www.northface.co",
    rating: 4.4,
    reviews: 12.7,
    address: "1377 49th Avenue Clyde River, 0E0",
    email: "thenorthface@dayrep.com",
    phone: "+81(07) 867-924-6639",
    revenue: 457,
    progress: 30,
    stock: 1.6,
    sells: 13.9,
    clients: 2.1,
    image: thenorthface
  }
];