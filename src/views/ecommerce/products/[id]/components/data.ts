import { currency } from "@/helpers/constants";
import type { InfoWidgetsType } from '@/views/ecommerce/products/[id]/components/types';

export const infoWidgets: InfoWidgetsType[] = [
  {
    icon: 'solar:kick-scooter-bold-duotone',
    title: `Free shipping for all orders over ${currency}200`,
    caption: 'Only in this week'
  },
  {
    icon: 'solar:ticket-bold-duotone',
    title: 'Special discounts for customers',
    caption: `Coupons up to ${currency} 100`
  },
  {
    icon: 'solar:gift-bold-duotone',
    title: 'Free gift wrapping',
    caption: 'With 100 letters custom note'
  },
  {
    icon: 'solar:headphones-round-sound-bold-duotone',
    title: 'Expert Customer Service',
    caption: '8:00 - 20:00, 7 days/wee'
  },
];