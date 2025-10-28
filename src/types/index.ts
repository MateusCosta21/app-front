import type { RouteParamsRaw } from 'vue-router';
import type { ApexOptions } from "apexcharts";

export type RouteType = {
    name: string;
    params?: RouteParamsRaw;
    url?: string;
};

export type StatisticType = {
    title: string;
    description?: string;
    statistic: number;
    growth?: number;
    prefix?: string;
    suffix?: string;
    duration?: 'week' | 'month' | 'year';
};

export type StatisticCardType = {
    icon: string;
    variant?: string;
    background?: {
        color?: string;
        icon?: string;
        image?: string;
    };
} & StatisticType;


export type ApexChartType = {
    height: number;
    type?: string;
    series: any[];
    options: ApexOptions;
};

export type PaymentMethodType = 'mastercard' | 'visa' | 'paypal';

export type StatusType = 'completed' | 'pending' | 'cancel';;

export type TableListType = {
    id?: string;
    img?: string;
    name?: string;
    date: string;
    total: number;
    items?: string;
    email?: string;
    due?: number;
    purchaseStatus?: string;
    status: StatusType;
    paymentMethod?: PaymentMethodType;
};

export type ProductType = {
    id: string;
    image: string;
    title: string;
    price: number;
    rating: { star: number, review: number; };
    category: string;
    gender: 'men' | 'women' | 'kids';
    date: Date;
    size: 's' | 'm' | 'l' | 'xl' | 'xxl',
    stock: {
        left: number;
        sold: number;
    };
    quantity: number;
    tex: number;
    color: string;
    total?: number;
    itemStatus: 'Published' | 'Pending' | 'Draft';
    discount: number;
    code: string;
    endDate: Date;
    productStatus: 'Active' | 'Expired';
    bookmark?: boolean;
};