import { currency } from "@/helpers/constants";
import type { ApexChartType, StatisticCardType, TableListType } from "@/types";
import type { InvoiceType } from "@/views/users/customers/[id]/components/types";

export const statistics: StatisticCardType[] = [
  {
    title: 'Total Invoice',
    statistic: 234,
    icon: 'solar:bill-list-bold-duotone',
  },
  {
    title: 'Total Order',
    statistic: 219,
    icon: 'solar:box-bold-duotone',
  },
  {
    title: 'Total Expense',
    statistic: 2189,
    icon: 'solar:chat-round-money-bold-duotone',
    prefix: currency
  }
];

export const transactionHistory: TableListType[] = [
  {
    id: 'INV2540',
    status: 'completed',
    total: 421.00,
    date: '07 Jan, 2023',
    paymentMethod: 'mastercard',
  },
  {
    id: 'INV3924',
    status: 'cancel',
    total: 736.00,
    date: '03 Dec, 2023',
    paymentMethod: 'visa',
  },
  {
    id: 'INV5032',
    status: 'completed',
    total: 347.00,
    date: '28 Sep, 2023',
    paymentMethod: 'paypal',
  },
  {
    id: 'INV1695',
    status: 'pending',
    total: 457.00,
    date: '10 Aug, 2023',
    paymentMethod: 'mastercard',
  },
  {
    id: 'INV8473',
    status: 'completed',
    total: 414.00,
    date: '22 May, 2023',
    paymentMethod: 'visa',
  },
];

export const latestInvoice: InvoiceType[] = [
  {
    id: 'INV2540',
    date: '16 May 2024'
  },
  {
    id: 'INV0914',
    date: '17 Jan 2024'
  },
  {
    id: 'INV3801',
    date: '09 Nov 2023'
  },
  {
    id: 'INV4782',
    date: '21 Aug 2023'
  },
];

export const balanceChart: ApexChartType = {
  height: 208,
  type: "area",
  series: [
    {
      data: [25, 66, 41, 89, 63, 25, 44, 12, 36, 9, 54],
    },
  ],
  options: {
    chart: {
      type: "area",
      height: 208,
      sparkline: {
        enabled: true,
      },
    },
    stroke: {
      width: 2,
      curve: "smooth",
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "light",
        type: "vertical",
        opacityFrom: 0.4,
        opacityTo: 0,
        stops: [0, 100],
      },
    },

    markers: {
      size: 0,
    },
    colors: ["#FF6C2F"],
    tooltip: {
      fixed: {
        enabled: false,
      },
      x: {
        show: false,
      },
      y: {
        title: {
          formatter: function (seriesName) {
            return "";
          },
        },
      },
      marker: {
        show: false,
      },
    },
  }
};