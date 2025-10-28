import { currency, currentYear } from "@/helpers/constants";
import type { ApexChartType, StatisticCardType } from "@/types";
import type { RecentOrderType, TopPagesType } from "@/views/dashboards/types";

import product11 from '@/assets/images/products/product-1(1).png';
import product4 from '@/assets/images/products/product-4.png';
import product5 from '@/assets/images/products/product-5.png';
import product6 from '@/assets/images/products/product-6.png';
import product12 from '@/assets/images/products/product-1(2).png';

export const statistics: StatisticCardType[] = [
    {
        icon: 'solar:cart-5-bold-duotone',
        title: 'Total Orders',
        statistic: 13647,
        growth: 2.3,
        duration: 'week'
    },
    {
        icon: 'bx-award',
        title: 'New Leads',
        statistic: 9526,
        growth: 8.1,
        duration: 'month'
    },
    {
        icon: 'bxs-backpack',
        title: 'Deals',
        statistic: 976,
        growth: -0.3,
        duration: 'month'
    },
    {
        icon: 'bx-dollar-circle',
        title: 'Booked Revenue',
        statistic: 123.6,
        prefix: currency,
        suffix: 'k',
        growth: -10.6,
        duration: 'month'
    },
];

export const performanceChart: ApexChartType = {
    height: 297,
    type: "line",
    series: [
        {
            name: "Page Views",
            type: "bar",
            data: [34, 65, 46, 68, 49, 61, 42, 44, 78, 52, 63, 67],
        },
        {
            name: "Clicks",
            type: "area",
            data: [8, 12, 7, 17, 21, 11, 5, 9, 7, 29, 12, 35],
        },
    ],
    options: {
        chart: {
            height: 313,
            type: "line",
            toolbar: {
                show: false,
            },
        },
        stroke: {
            dashArray: [0, 0],
            width: [0, 2],
            curve: 'smooth'
        },
        fill: {
            opacity: [1, 1],
            type: ['solid', 'gradient'],
            gradient: {
                type: "vertical",
                inverseColors: false,
                opacityFrom: 0.5,
                opacityTo: 0,
                stops: [0, 90]
            },
        },
        markers: {
            size: [0, 0],
            strokeWidth: 2,
            hover: {
                size: 4,
            },
        },
        xaxis: {
            categories: [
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
            axisTicks: {
                show: false,
            },
            axisBorder: {
                show: false,
            },
        },
        yaxis: {
            min: 0,
            axisBorder: {
                show: false,
            }
        },
        grid: {
            show: true,
            strokeDashArray: 3,
            xaxis: {
                lines: {
                    show: false,
                },
            },
            yaxis: {
                lines: {
                    show: true,
                },
            },
            padding: {
                top: 0,
                right: -2,
                bottom: 0,
                left: 10,
            },
        },
        legend: {
            show: true,
            horizontalAlign: "center",
            offsetX: 0,
            offsetY: 5,
            markers: {},
            itemMargin: {
                horizontal: 10,
                vertical: 0,
            },
        },
        plotOptions: {
            bar: {
                columnWidth: "30%",
                barHeight: "70%",
                borderRadius: 3,
            },
        },
        colors: ["#ff6c2f", "#22c55e"],
        tooltip: {
            shared: true,
            y: [{
                formatter: function (y: number) {
                    if (typeof y !== "undefined") {
                        return y.toFixed(1) + "k";
                    }
                    return y;
                },
            },
            {
                formatter: function (y: number) {
                    if (typeof y !== "undefined") {
                        return y.toFixed(1) + "k";
                    }
                    return y;
                },
            },
            ],
        },
    }
};

export const conversionsChart: ApexChartType = {
    height: 292,
    type: 'radialBar',
    series: [65.2],
    options: {
        chart: {
            height: 292,
            type: 'radialBar',
        },
        plotOptions: {
            radialBar: {
                startAngle: -135,
                endAngle: 135,
                dataLabels: {
                    name: {
                        fontSize: '14px',
                        color: "undefined",
                        offsetY: 100
                    },
                    value: {
                        offsetY: 55,
                        fontSize: '20px',
                        color: undefined,
                        formatter: function (val) {
                            return val + "%";
                        }
                    }
                },
                track: {
                    background: "rgba(170,184,197, 0.2)",
                    margin: 0
                },
            }
        },
        fill: {
            gradient: {
                // enabled: true,
                shade: 'dark',
                shadeIntensity: 0.2,
                inverseColors: false,
                opacityFrom: 1,
                opacityTo: 1,
                stops: [0, 50, 65, 91]
            },
        },
        stroke: {
            dashArray: 4
        },
        colors: ["#ff6c2f", "#22c55e"],
        labels: ['Returning Customer'],
        responsive: [{
            breakpoint: 380,
            options: {
                chart: {
                    height: 180
                }
            }
        }],
        grid: {
            padding: {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0
            }
        }
    }
};

export const topPages: TopPagesType[] = [
    {
        path: 'larkon/ecommerce.html',
        views: 465,
        exitRate: 4.4,
        badgeType: 'success'
    },
    {
        path: 'larkon/dashboard.html',
        views: 426,
        exitRate: 20.4,
        badgeType: 'danger'
    },
    {
        path: 'larkon/chat.html',
        views: 254,
        exitRate: 12.25,
        badgeType: 'warning'
    },
    {
        path: 'larkon/auth-login.html',
        views: 3369,
        exitRate: 5.2,
        badgeType: 'success'
    },
    {
        path: 'larkon/email.html',
        views: 985,
        exitRate: 64.2,
        badgeType: 'danger'
    },
    {
        path: 'larkon/social.html',
        views: 653,
        exitRate: 2.4,
        badgeType: 'success'
    },
    {
        path: 'larkon/blog.html',
        views: 478,
        exitRate: 1.4,
        badgeType: 'danger'
    }
];

export const recentOrder: RecentOrderType[] = [
    {
        id: 'RB5625',
        date: '29 April ' + +currentYear,
        product: product11,
        name: 'Anna M. Hines',
        email: 'anna.hines@mail.com',
        phone: '(+1)-555-1564-261',
        location: 'Burr Ridge/Illinois',
        paymentMethod: 'credit-card',
        status: 'completed'
    },
    {
        id: 'RB9652',
        date: '25 April ' + +currentYear,
        product: product4,
        name: 'Judith H. Fritsche',
        email: 'judith.fritsche.com',
        phone: '(+57)-305-5579-759',
        location: 'SULLIVAN/Kentucky',
        paymentMethod: 'credit-card',
        status: 'completed'
    },
    {
        id: 'RB5984',
        date: '25 April ' + +currentYear,
        product: product5,
        name: 'Peter T. Smith',
        email: 'peter.smith@mail.com',
        phone: '(+33)-655-5187-93',
        location: 'Yreka/California',
        paymentMethod: 'pay-pal',
        status: 'completed'
    },
    {
        id: 'RB3625',
        date: '21 April ' + +currentYear,
        product: product6,
        name: 'Emmanuel J. Delcid',
        email: 'emmanuel.delicid@mail.com',
        phone: '(+30)-693-5553-637',
        location: 'Atlanta/Georgia',
        paymentMethod: 'pay-pal',
        status: 'processing'
    },
    {
        id: 'RB8652',
        date: '18 April ' + +currentYear,
        product: product12,
        name: 'William J. Cook',
        email: 'william.cook@mail.com',
        phone: '(+91)-855-5446-150',
        location: 'Rosenberg/Texas',
        paymentMethod: 'credit-card',
        status: 'processing'
    }
];