import type { ApexChartType } from "@/types";
import type { ProductType, WidgetType } from "@/views/users/sellers/[id]/components/types";

import product1 from '@/assets/images/product/p-1.png';
import product2 from '@/assets/images/product/p-2.png';
import product3 from '@/assets/images/product/p-3.png';
import product4 from '@/assets/images/product/p-4.png';
import product5 from '@/assets/images/product/p-5.png';

export const widgets: WidgetType[] = [
  {
    title: 'Item Stock',
    statistic: '865',
  },
  {
    title: 'Sells',
    statistic: '+4.5k'
  },
  {
    title: 'Happy Client',
    statistic: '+2k'
  },
  {
    title: 'Followers',
    statistic: '+36k'
  },
];

export const latestProduct: ProductType[] = [
  {
    id: 'ID46765',
    name: 'Black T-shirt',
    img: product1,
    variant: 4,
    category: 'Fashion',
    date: '08/05/2023',
    published: 'published',
  },
  {
    id: 'ID36192',
    name: 'Olive Green Leather Bag',
    img: product2,
    variant: 2,
    category: 'Hand Bag',
    date: '10/05/2023',
    published: 'pending',
  },
  {
    id: 'ID37729',
    name: 'Women Golden Dress',
    img: product3,
    variant: 5,
    category: 'Fashion',
    date: '20/05/2023',
    published: 'published',
  },
  {
    id: 'ID09260',
    name: 'Gray Cap For Men',
    img: product4,
    variant: 3,
    category: 'Cap',
    date: '21/05/2023',
    published: 'published',
  },
  {
    id: 'ID24109',
    name: 'Dark Green Cargo Pent',
    img: product5,
    variant: 6,
    category: 'Fashion',
    date: '23/05/2023',
    published: 'draft',
  },
];


export const gainChart: ApexChartType = {
  height: 328,
  type: "area",
  series: [
    {
      name: "Expenses",
      data: [16800, 16800, 15500, 17000, 14800, 15500, 19000, 16000, 15000, 17000, 14000, 17000,],
    },
    {
      name: "Income",
      data: [16500, 17500, 16200, 21500, 17300, 16000, 16000, 17000, 16000, 19000, 18000, 19000,],
    },
  ],
  options: {
    chart: {
      height: 328,
      type: "area",

      dropShadow: {
        enabled: true,
        opacity: 0.2,
        blur: 10,
        left: -7,
        top: 22,
      },
      toolbar: {
        show: false,
      },
    },
    colors: ["#47ad94", "#ff6c2f"],
    dataLabels: {
      enabled: false,
    },

    stroke: {
      show: true,
      curve: "smooth",
      width: 2,
      lineCap: "square",
    },
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    xaxis: {
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      crosshairs: {
        show: true,
      },
      labels: {
        offsetX: 0,
        offsetY: 5,
        style: {
          fontSize: "12px",
          cssClass: "apexcharts-xaxis-title",
        },
      },
    },
    yaxis: {
      labels: {
        formatter: function (value, index) {
          return value / 1000 + "K";
        },
        offsetX: -15,
        offsetY: 0,
        style: {
          fontSize: "12px",
          cssClass: "apexcharts-yaxis-title",
        },
      },
    },
    grid: {
      borderColor: "#191e3a",
      strokeDashArray: 5,
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: false,
        },
      },
      padding: {
        top: -50,
        right: 0,
        bottom: 0,
        left: 5,
      },
    },
    legend: {
      show: false,
    },

    fill: {
      type: "gradient",
      gradient: {
        type: "vertical",
        shadeIntensity: 1,
        inverseColors: !1,
        opacityFrom: 0.12,
        opacityTo: 0.1,
        stops: [100, 100],
      },
    },
    responsive: [
      {
        breakpoint: 575,
        options: {
          legend: {
            offsetY: -50,
          },
        },
      },
    ],
  }
};

