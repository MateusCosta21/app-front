const setTitle = (title: string) => {
    return title ? `${title} | Larkon Vue - Responsive Admin Dashboard Template` : 'Larkon Vue - Responsive Admin Dashboard Template';
};

const authRoutes = [
    {
        path: '/auth/sign-in',
        name: 'auth.sign-in',
        meta: {
            title: setTitle('Sign In')
        },
        component: () => import('@/views/auth/sign-in.vue')
    },
    {
        path: '/auth/sign-up',
        name: 'auth.sign-up',
        meta: {
            title: setTitle('Sign Up')
        },
        component: () => import('@/views/auth/sign-up.vue')
    },
    {
        path: '/auth/reset-password',
        name: 'auth.reset-password',
        meta: {
            title: setTitle('Reset Password')
        },
        component: () => import('@/views/auth/reset-password.vue')
    },
    {
        path: '/auth/lock-screen',
        name: 'auth.lock-screen',
        meta: {
            title: setTitle('Lock Screen')
        },
        component: () => import('@/views/auth/lock-screen.vue')
    }
];

const errorRoutes = [
    {
        path: '/404',
        name: 'error.404',
        meta: {
            title: setTitle('Error 404')
        },
        component: () => import('@/views/pages/error-404.vue')
    },
    {
        path: '/404-alt',
        name: 'error.404-alt',
        meta: {
            title: setTitle('Error 404 Alt')
        },
        component: () => import('@/views/pages/error-404-alt.vue')
    },
    {
        path: '/:catchAll(.*)',
        redirect: '404'
    }
];

const dashboardRoutes = [
    {
        path: '/',
        name: 'dashboards.index',
        meta: {
            title: setTitle('Dashboard'),
            authRequired: true
        },
        component: () => import('@/views/dashboards/index.vue'),
    },

    // Products
    {
        path: '/product/list',
        name: 'product.list',
        meta: {
            title: setTitle('Product List'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/products/list/index.vue'),
    },
    {
        path: '/product/grid',
        name: 'product.grid',
        meta: {
            title: setTitle('Product Grid'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/products/grid/index.vue'),
    },
    {
        path: '/product/:id',
        name: 'product.details',
        params: { id: '1001' },
        meta: {
            title: setTitle('Product Details'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/products/[id]/index.vue'),
    },
    {
        path: '/product/:id/edit',
        name: 'product.edit',
        params: { id: '1001' },
        meta: {
            title: setTitle('Product Edit'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/products/[id]/edit/index.vue'),
    },
    {
        path: '/product/create',
        name: 'product.create',
        meta: {
            title: setTitle('Product Create'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/products/create/index.vue'),
    },

    // Category
    {
        path: '/category/list',
        name: 'category.list',
        meta: {
            title: setTitle('Category List'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/category/list/index.vue'),
    },
    {
        path: '/category/:id/edit',
        name: 'category.edit',
        params: { id: '1001' },
        meta: {
            title: setTitle('Category Edit'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/category/[id]/edit/index.vue'),
    },
    {
        path: '/category/create',
        name: 'category.create',
        meta: {
            title: setTitle('Category Create'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/category/create/index.vue'),
    },

    // Inventory
    {
        path: '/inventory/warehouse',
        name: 'inventory.warehouse',
        meta: {
            title: setTitle('Inventory Warehouse'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/inventory/warehouse/index.vue'),
    },
    {
        path: '/inventory/received-order',
        name: 'inventory.received-order',
        meta: {
            title: setTitle('Inventory Received Order'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/inventory/orders/index.vue'),
    },

    // Orders
    {
        path: '/orders/list',
        name: 'orders.list',
        meta: {
            title: setTitle('Orders List'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/orders/list/index.vue'),
    },
    {
        path: '/order/:id',
        name: 'order.details',
        params: { id: '1001' },
        meta: {
            title: setTitle('Orders Details'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/orders/[id]/index.vue'),
    },
    {
        path: '/orders/cart',
        name: 'orders.cart',
        meta: {
            title: setTitle('Orders Cart'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/orders/cart/index.vue'),
    },
    {
        path: '/orders/checkout',
        name: 'orders.checkout',
        meta: {
            title: setTitle('Orders Checkout'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/orders/checkout/index.vue'),
    },

    // Purchases
    {
        path: '/purchases/list',
        name: 'purchases.list',
        meta: {
            title: setTitle('Purchases List'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/purchases/list/index.vue'),
    },
    {
        path: '/purchases/order',
        name: 'purchases.order',
        meta: {
            title: setTitle('Purchases Order'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/purchases/order/index.vue'),
    },
    {
        path: '/purchases/returns',
        name: 'purchases.returns',
        meta: {
            title: setTitle('Purchases Returns'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/purchases/returns/index.vue'),
    },
    // Attributes
    {
        path: '/attributes/list',
        name: 'attributes.list',
        meta: {
            title: setTitle('Attributes List'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/attributes/list/index.vue'),
    },
    {
        path: '/attribute/:id/edit',
        name: 'attribute.edit',
        params: { id: '1001' },
        meta: {
            title: setTitle('Attributes Edit'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/attributes/[id]/edit/index.vue'),
    },
    {
        path: '/attributes/create',
        name: 'attributes.create',
        meta: {
            title: setTitle('Attributes Create'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/attributes/create/index.vue'),
    },

    // Invoices
    {
        path: '/invoice/list',
        name: 'invoice.list',
        meta: {
            title: setTitle('Invoice List'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/invoice/list/index.vue'),
    },
    {
        path: '/invoice/:id',
        name: 'invoice.details',
        params: { id: '1001' },
        meta: {
            title: setTitle('Invoice Details'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/invoice/[id]/index.vue'),
    },
    {
        path: '/invoice/create',
        name: 'invoice.create',
        meta: {
            title: setTitle('Invoice Create'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/invoice/create/index.vue'),
    },

    // Settings
    {
        path: '/settings',
        name: 'settings',
        meta: {
            title: setTitle('Settings'),
            authRequired: true
        },
        component: () => import('@/views/ecommerce/settings/index.vue'),
    },
];

const usersRoutes = [
    {
        path: '/user/profile',
        name: 'user.profile',
        meta: {
            title: setTitle('Profile'),
            authRequired: true
        },
        component: () => import('@/views/users/profile/index.vue')
    },
    {
        path: '/role/list',
        name: 'role.list',
        meta: {
            title: setTitle('Roles List'),
            authRequired: true
        },
        component: () => import('@/views/users/roles/list/index.vue')
    },
    {
        path: '/role/:id/edit',
        name: 'role.edit',
        params: { id: '1001' },
        meta: {
            title: setTitle('Role Edit'),
            authRequired: true
        },
        component: () => import('@/views/users/roles/[id]/edit/index.vue'),
    },
    {
        path: '/role/create',
        name: 'role.create',
        meta: {
            title: setTitle('Role Create'),
            authRequired: true
        },
        component: () => import('@/views/users/roles/create/index.vue')
    },
    {
        path: '/user/permissions',
        name: 'user.permissions',
        meta: {
            title: setTitle('Permissions'),
            authRequired: true
        },
        component: () => import('@/views/users/permissions/index.vue')
    },
    {
        path: '/customer/list',
        name: 'customer.list',
        meta: {
            title: setTitle('Customers List'),
            authRequired: true
        },
        component: () => import('@/views/users/customers/list/index.vue')
    },
    {
        path: '/customer/:id',
        name: 'customer.details',
        params: { id: '1001' },
        meta: {
            title: setTitle('Customer Details'),
            authRequired: true
        },
        component: () => import('@/views/users/customers/[id]/index.vue'),
    },
    {
        path: '/seller/list',
        name: 'seller.list',
        meta: {
            title: setTitle('Sellers List'),
            authRequired: true
        },
        component: () => import('@/views/users/sellers/list/index.vue')
    },
    {
        path: '/seller/:id',
        name: 'seller.details',
        params: { id: '1001' },
        meta: {
            title: setTitle('Seller Details'),
            authRequired: true
        },
        component: () => import('@/views/users/sellers/[id]/index.vue'),
    },
    {
        path: '/seller/:id/edit',
        name: 'seller.edit',
        params: { id: '1001' },
        meta: {
            title: setTitle('Seller Edit'),
            authRequired: true
        },
        component: () => import('@/views/users/sellers/[id]/edit/index.vue'),
    },
    {
        path: '/seller/create',
        name: 'seller.create',
        meta: {
            title: setTitle('Sellers Create'),
            authRequired: true
        },
        component: () => import('@/views/users/sellers/create/index.vue')
    },
];

const otherRoutes = [
    {
        path: '/coupons/list',
        name: 'coupons.list',
        meta: {
            title: setTitle('Coupons'),
            authRequired: true
        },
        component: () => import('@/views/other/coupons/list/index.vue')
    },
    {
        path: '/coupons/add',
        name: 'coupons.add',
        meta: {
            title: setTitle('Coupons Add'),
            authRequired: true
        },
        component: () => import('@/views/other/coupons/add/index.vue')
    },
    {
        path: '/coupons/review',
        name: 'coupons.review',
        meta: {
            title: setTitle('Reviews List'),
            authRequired: true
        },
        component: () => import('@/views/other/reviews/index.vue')
    },
];

const supportRoutes = [
    {
        path: '/support/help-center',
        name: 'support.help-center',
        meta: {
            title: setTitle('Help Center'),
            authRequired: true
        },
        component: () => import('@/views/support/help-center.vue')
    },
    {
        path: '/support/faqs',
        name: 'support.faqs',
        meta: {
            title: setTitle('FAQs'),
            authRequired: true
        },
        component: () => import('@/views/support/faqs.vue')
    },
    {
        path: '/support/privacy-policy',
        name: 'support.privacy-policy',
        meta: {
            title: setTitle('Privacy Policy'),
            authRequired: true
        },
        component: () => import('@/views/support/privacy-policy.vue')
    },
];

const appRoutes = [
    {
        path: '/apps/chat',
        name: 'apps.chat',
        meta: {
            title: setTitle('Chat'),
            authRequired: true
        },
        component: () => import('@/views/apps/chat/index.vue')
    },
    {
        path: '/apps/email',
        name: 'apps.email',
        meta: {
            title: setTitle('Email'),
            authRequired: true
        },
        component: () => import('@/views/apps/email/index.vue')
    },
    {
        path: '/apps/todo',
        name: 'apps.todo',
        meta: {
            title: setTitle('Todo'),
            authRequired: true
        },
        component: () => import('@/views/apps/todo/index.vue')
    },
    {
        path: '/apps/calendar',
        name: 'apps.calendar',
        meta: {
            title: setTitle('Calendar'),
            authRequired: true
        },
        component: () => import('@/views/apps/calendar/index.vue')
    }
];

const pagesRoutes = [
    {
        path: '/pages/welcome',
        name: 'pages.welcome',
        meta: {
            title: setTitle('Welcome'),
            authRequired: true
        },
        component: () => import('@/views/pages/welcome.vue')
    },
    {
        path: '/pages/coming-soon',
        name: 'pages.coming-soon',
        meta: {
            title: setTitle('Coming Soon'),
            authRequired: true
        },
        component: () => import('@/views/pages/coming-soon.vue')
    },
    {
        path: '/pages/timeline',
        name: 'pages.timeline',
        meta: {
            title: setTitle('Timeline'),
            authRequired: true
        },
        component: () => import('@/views/pages/timeline/index.vue')
    },
    {
        path: '/pages/pricing',
        name: 'pages.pricing',
        meta: {
            title: setTitle('Pricing'),
            authRequired: true
        },
        component: () => import('@/views/pages/pricing/index.vue')
    },
    {
        path: '/pages/maintenance',
        name: 'pages.maintenance',
        meta: {
            title: setTitle('Maintenance'),
            authRequired: true
        },
        component: () => import('@/views/pages/maintenance.vue')
    },
    {
        path: '/widgets',
        name: 'widgets',
        meta: {
            title: setTitle('Widgets'),
            authRequired: true
        },
        component: () => import('@/views/widgets/index.vue')
    }
];

const uiRoutes = [
    {
        path: '/ui/accordions',
        name: 'ui.accordions',
        meta: {
            title: setTitle('Accordions'),
            authRequired: true
        },
        component: () => import('@/views/ui/Accordions.vue')
    },
    {
        path: '/ui/alerts',
        name: 'ui.alerts',
        meta: {
            title: setTitle('Alerts'),
            authRequired: true
        },
        component: () => import('@/views/ui/Alerts.vue')
    },
    {
        path: '/ui/avatars',
        name: 'ui.avatars',
        meta: {
            title: setTitle('Avatars'),
            authRequired: true
        },
        component: () => import('@/views/ui/Avatars.vue')
    },
    {
        path: '/ui/badges',
        name: 'ui.badges',
        meta: {
            title: setTitle('Badges'),
            authRequired: true
        },
        component: () => import('@/views/ui/Badges.vue')
    },
    {
        path: '/ui/breadcrumb',
        name: 'ui.breadcrumb',
        meta: {
            title: setTitle('Breadcrumb'),
            authRequired: true
        },
        component: () => import('@/views/ui/Breadcrumb.vue')
    },
    {
        path: '/ui/buttons',
        name: 'ui.buttons',
        meta: {
            title: setTitle('Buttons'),
            authRequired: true
        },
        component: () => import('@/views/ui/Buttons.vue')
    },
    {
        path: '/ui/cards',
        name: 'ui.cards',
        meta: {
            title: setTitle('Cards'),
            authRequired: true
        },
        component: () => import('@/views/ui/Cards.vue')
    },
    {
        path: '/ui/carousel',
        name: 'ui.carousel',
        meta: {
            title: setTitle('Carousel'),
            authRequired: true
        },
        component: () => import('@/views/ui/Carousel.vue')
    },
    {
        path: '/ui/collapse',
        name: 'ui.collapse',
        meta: {
            title: setTitle('Collapse'),
            authRequired: true
        },
        component: () => import('@/views/ui/Collapse.vue')
    },
    {
        path: '/ui/dropdowns',
        name: 'ui.dropdowns',
        meta: {
            title: setTitle('Dropdowns'),
            authRequired: true
        },
        component: () => import('@/views/ui/Dropdowns.vue')
    },
    {
        path: '/ui/list-group',
        name: 'ui.list-group',
        meta: {
            title: setTitle('ListGroup'),
            authRequired: true
        },
        component: () => import('@/views/ui/ListGroup.vue')
    },
    {
        path: '/ui/modals',
        name: 'ui.modals',
        meta: {
            title: setTitle('Modals'),
            authRequired: true
        },
        component: () => import('@/views/ui/Modals.vue')
    },
    {
        path: '/ui/offcanvas',
        name: 'ui.offcanvas',
        meta: {
            title: setTitle('Offcanvas'),
            authRequired: true
        },
        component: () => import('@/views/ui/Offcanvas.vue')
    },
    {
        path: '/ui/pagination',
        name: 'ui.pagination',
        meta: {
            title: setTitle('Pagination'),
            authRequired: true
        },
        component: () => import('@/views/ui/Pagination.vue')
    },
    {
        path: '/ui/placeholders',
        name: 'ui.placeholders',
        meta: {
            title: setTitle('Placeholders'),
            authRequired: true
        },
        component: () => import('@/views/ui/Placeholders.vue')
    },
    {
        path: '/ui/popovers',
        name: 'ui.popovers',
        meta: {
            title: setTitle('Popovers'),
            authRequired: true
        },
        component: () => import('@/views/ui/Popovers.vue')
    },
    {
        path: '/ui/progress',
        name: 'ui.progress',
        meta: {
            title: setTitle('Progress'),
            authRequired: true
        },
        component: () => import('@/views/ui/Progress.vue')
    },
    {
        path: '/ui/scrollspy',
        name: 'ui.scrollspy',
        meta: {
            title: setTitle('Scrollspy'),
            authRequired: true
        },
        component: () => import('@/views/ui/Scrollspy.vue')
    },
    {
        path: '/ui/spinners',
        name: 'ui.spinners',
        meta: {
            title: setTitle('Spinners'),
            authRequired: true
        },
        component: () => import('@/views/ui/Spinners.vue')
    },
    {
        path: '/ui/tabs',
        name: 'ui.tabs',
        meta: {
            title: setTitle('Tabs'),
            authRequired: true
        },
        component: () => import('@/views/ui/Tabs.vue')
    },
    {
        path: '/ui/toasts',
        name: 'ui.toasts',
        meta: {
            title: setTitle('Toasts'),
            authRequired: true
        },
        component: () => import('@/views/ui/Toasts.vue')
    },
    {
        path: '/ui/tooltips',
        name: 'ui.tooltips',
        meta: {
            title: setTitle('Tooltips'),
            authRequired: true
        },
        component: () => import('@/views/ui/Tooltips.vue')
    }
];

const advancedUIRoutes = [
    {
        path: '/advanced/ratings',
        name: 'advanced.ratings',
        meta: {
            title: setTitle('Ratings'),
            authRequired: true
        },
        component: () => import('@/views/advanced/ratings/index.vue')
    },
    {
        path: '/advanced/alert',
        name: 'advanced.alert',
        meta: {
            title: setTitle('Sweet Alert'),
            authRequired: true
        },
        component: () => import('@/views/advanced/alert/index.vue')
    },
    {
        path: '/advanced/swiper',
        name: 'advanced.swiper',
        meta: {
            title: setTitle('Swiper'),
            authRequired: true
        },
        component: () => import('@/views/advanced/swiper/index.vue')
    },
    {
        path: '/advanced/scrollbar',
        name: 'advanced.scrollbar',
        meta: {
            title: setTitle('Scrollbar'),
            authRequired: true
        },
        component: () => import('@/views/advanced/scrollbar/index.vue')
    },
    {
        path: '/advanced/toastify',
        name: 'advanced.toastify',
        meta: {
            title: setTitle('Toastify'),
            authRequired: true
        },
        component: () => import('@/views/advanced/toastify/index.vue')
    }
];

const chartsRoutes = [
    {
        path: '/charts/area',
        name: 'charts.area',
        meta: {
            title: setTitle('Apex Area Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/area/index.vue')
    },
    {
        path: '/charts/bar',
        name: 'charts.bar',
        meta: {
            title: setTitle('Apex Bar Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/bar/index.vue')
    },
    {
        path: '/charts/boxplot',
        name: 'charts.boxplot',
        meta: {
            title: setTitle('Apex Boxplot Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/boxplot/index.vue')
    },
    {
        path: '/charts/bubble',
        name: 'charts.bubble',
        meta: {
            title: setTitle('Apex Bubble Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/bubble/index.vue')
    },
    {
        path: '/charts/candlestick',
        name: 'charts.candlestick',
        meta: {
            title: setTitle('Apex Candlestick Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/candlestick/index.vue')
    },
    {
        path: '/charts/column',
        name: 'charts.column',
        meta: {
            title: setTitle('Apex Column Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/column/index.vue')
    },
    {
        path: '/charts/heatmap',
        name: 'charts.heatmap',
        meta: {
            title: setTitle('Apex Heatmap Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/heatmap/index.vue')
    },
    {
        path: '/charts/line',
        name: 'charts.line',
        meta: {
            title: setTitle('Apex Line Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/line/index.vue')
    },
    {
        path: '/charts/mixed',
        name: 'charts.mixed',
        meta: {
            title: setTitle('Apex Mixed Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/mixed/index.vue')
    },
    {
        path: '/charts/pie',
        name: 'charts.pie',
        meta: {
            title: setTitle('Apex Pie Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/pie/index.vue')
    },
    {
        path: '/charts/polar',
        name: 'charts.polar',
        meta: {
            title: setTitle('Apex Polar Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/polar/index.vue')
    },
    {
        path: '/charts/radar',
        name: 'charts.radar',
        meta: {
            title: setTitle('Apex Radar Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/radar/index.vue')
    },
    {
        path: '/charts/radial-bar',
        name: 'charts.radial-bar',
        meta: {
            title: setTitle('Apex Radial Bar Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/radial-bar/index.vue')
    },
    {
        path: '/charts/scatter',
        name: 'charts.scatter',
        meta: {
            title: setTitle('Apex Scatter Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/scatter/index.vue')
    },
    {
        path: '/charts/timeline',
        name: 'charts.timeline',
        meta: {
            title: setTitle('Apex Timeline Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/timeline/index.vue')
    },
    {
        path: '/charts/treemap',
        name: 'charts.treemap',
        meta: {
            title: setTitle('Apex Treemap Chart'),
            authRequired: true
        },
        component: () => import('@/views/charts/treemap/index.vue')
    }
];

const formRoutes = [
    {
        path: '/forms/basic',
        name: 'forms.basic',
        meta: {
            title: setTitle('Form Basic'),
            authRequired: true
        },
        component: () => import('@/views/forms/basic.vue')
    },
    {
        path: '/forms/checkbox',
        name: 'forms.checkbox',
        meta: {
            title: setTitle('Form Checkbox'),
            authRequired: true
        },
        component: () => import('@/views/forms/checkbox.vue')
    },
    {
        path: '/forms/select',
        name: 'forms.select',
        meta: {
            title: setTitle('Choice Select'),
            authRequired: true
        },
        component: () => import('@/views/forms/select.vue')
    },
    {
        path: '/forms/clipboard',
        name: 'forms.clipboard',
        meta: {
            title: setTitle('Clipboard'),
            authRequired: true
        },
        component: () => import('@/views/forms/clipboard.vue')
    },
    {
        path: '/forms/flat-picker',
        name: 'forms.flat-picker',
        meta: {
            title: setTitle('Flat Picker'),
            authRequired: true
        },
        component: () => import('@/views/forms/flat-picker.vue')
    },
    {
        path: '/forms/validation',
        name: 'forms.validation',
        meta: {
            title: setTitle('Validation'),
            authRequired: true
        },
        component: () => import('@/views/forms/validation/index.vue')
    },
    {
        path: '/forms/wizard',
        name: 'forms.wizard',
        meta: {
            title: setTitle('Wizard'),
            authRequired: true
        },
        component: () => import('@/views/forms/wizard.vue')
    },
    {
        path: '/forms/file-uploads',
        name: 'forms.file-uploads',
        meta: {
            title: setTitle('File Uploads'),
            authRequired: true
        },
        component: () => import('@/views/forms/file-uploads.vue')
    },
    {
        path: '/forms/editors',
        name: 'forms.editors',
        meta: {
            title: setTitle('Editors'),
            authRequired: true
        },
        component: () => import('@/views/forms/editors.vue')
    },
    {
        path: '/forms/input-mask',
        name: 'forms.input-mask',
        meta: {
            title: setTitle('Input Mask'),
            authRequired: true
        },
        component: () => import('@/views/forms/input-mask.vue')
    },
    {
        path: '/forms/slider',
        name: 'forms.slider',
        meta: {
            title: setTitle('Slider'),
            authRequired: true
        },
        component: () => import('@/views/forms/slider.vue')
    }
];

const tablesRoutes = [
    {
        path: '/tables/basic',
        name: 'tables.basic',
        meta: {
            title: setTitle('Tables Basic'),
            authRequired: true
        },
        component: () => import('@/views/tables/basic.vue')
    },
    {
        path: '/tables/gridjs',
        name: 'tables.gridjs',
        meta: {
            title: setTitle('Tables Grid Js'),
            authRequired: true
        },
        component: () => import('@/views/tables/gridjs/index.vue')
    }
];

const iconsRoutes = [
    {
        path: '/icons/boxicons',
        name: 'icons.boxicons',
        meta: {
            title: setTitle('Boxicons Icons'),
            authRequired: true
        },
        component: () => import('@/views/icons/boxicons.vue')
    },
    {
        path: '/icons/solar',
        name: 'icons.solar',
        meta: {
            title: setTitle('Solar Icons'),
            authRequired: true
        },
        component: () => import('@/views/icons/solar.vue')
    }
];

const mapsRoutes = [
    {
        path: '/maps/google',
        name: 'maps.google',
        meta: {
            title: setTitle('Google Map'),
            authRequired: true
        },
        component: () => import('@/views/maps/google.vue')
    },
    {
        path: '/maps/vector',
        name: 'maps.vector',
        meta: {
            title: setTitle('Vector Map'),
            authRequired: true
        },
        component: () => import('@/views/maps/vector.vue')
    }
];

export const allRoutes = [...authRoutes, ...errorRoutes, ...dashboardRoutes, ...appRoutes, ...pagesRoutes, ...uiRoutes, ...advancedUIRoutes, ...chartsRoutes, ...formRoutes, ...tablesRoutes, ...iconsRoutes, ...mapsRoutes, ...usersRoutes, ...otherRoutes, ...supportRoutes];
