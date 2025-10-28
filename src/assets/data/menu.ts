import type { MenuItemType } from '@/types/menu';

export const MENU_ITEMS: MenuItemType[] = [
    {
        key: 'general',
        label: 'GENERAL',
        isTitle: true
    },
    {
        key: 'dashboards',
        icon: 'solar:widget-5-bold-duotone',
        label: 'Dashboard',
        route: { name: 'dashboards.index' },
    },
    {
        key: 'products',
        icon: 'solar:t-shirt-bold-duotone',
        label: 'Products',
        route: { name: 'dashboards.index' },
        children: [
            {
                key: 'products-list',
                label: 'List',
                route: { name: 'product.list' },
                parentKey: 'products'
            },
            {
                key: 'products-grid',
                label: 'Grid',
                route: { name: 'product.grid' },
                parentKey: 'products'
            },
            {
                key: 'products-details',
                label: 'Details',
                route: { name: 'product.details', params: { id: '1001' } },
                parentKey: 'products'
            },
            {
                key: 'products-edit',
                label: 'Edit',
                route: { name: 'product.edit', params: { id: '1001' } },
                parentKey: 'products'
            },
            {
                key: 'products-create',
                label: 'Create',
                route: { name: 'product.create' },
                parentKey: 'products'
            }
        ]
    },
    {
        key: 'category',
        icon: 'solar:clipboard-list-bold-duotone',
        label: 'Category',
        children: [
            {
                key: 'category-list',
                label: 'List',
                route: { name: 'category.list' },
                parentKey: 'category'
            },
            {
                key: 'category-edit',
                label: 'Edit',
                route: { name: 'category.edit', params: { id: '1001' } },
                parentKey: 'category'
            },
            {
                key: 'category-add',
                label: 'Create',
                route: { name: 'category.create' },
                parentKey: 'category'
            },
        ]
    },
    {
        key: 'inventory',
        label: 'Inventory',
        icon: 'solar:box-bold-duotone',
        children: [
            {
                key: 'warehouse',
                label: 'Warehouse',
                route: { name: 'inventory.warehouse' },
                parentKey: 'inventory'
            },
            {
                key: 'received-orders',
                label: 'Received Orders',
                route: { name: 'inventory.received-order' },
                parentKey: 'inventory'
            },
        ]
    },
    {
        key: 'orders',
        label: 'Orders',
        icon: 'solar:bag-smile-bold-duotone',
        children: [
            {
                key: 'orders-list',
                label: 'List',
                route: { name: 'orders.list' },
                parentKey: 'orders'
            },
            {
                key: 'order-detail',
                label: 'Detail',
                route: { name: 'order.details', params: { id: '1001' } },
                parentKey: 'orders'
            },
            {
                key: 'order-cart',
                label: 'Cart',
                route: { name: 'orders.cart' },
                parentKey: 'orders'
            },
            {
                key: 'order-checkout',
                label: 'Checkout',
                route: { name: 'orders.checkout' },
                parentKey: 'orders'
            },
        ]
    },
    {
        key: 'purchases',
        label: 'Purchases',
        icon: 'solar:card-send-bold-duotone',
        children: [
            {
                key: 'purchase-list',
                label: 'List',
                route: { name: 'purchases.list' },
                parentKey: 'purchases'
            },
            {
                key: 'purchase-order',
                label: 'Order',
                route: { name: 'purchases.order' },
                parentKey: 'purchases'
            },
            {
                key: 'purchase-returns',
                label: 'Returns',
                route: { name: 'purchases.returns' },
                parentKey: 'purchases'
            },
        ]
    },
    {
        key: 'attributes',
        label: 'Attributes',
        icon: 'solar:confetti-minimalistic-bold-duotone',
        children: [
            {
                key: 'attributes-list',
                label: 'List',
                route: { name: 'attributes.list' },
                parentKey: 'attributes'
            },
            {
                key: 'attributes-edit',
                label: 'Edit',
                route: { name: 'attribute.edit', params: { id: '1001' } },
                parentKey: 'attributes'
            },
            {
                key: 'attributes-add',
                label: 'Create',
                route: { name: 'attributes.create' },
                parentKey: 'attributes'
            },
        ]
    },
    {
        key: 'invoice',
        label: 'Invoices',
        icon: 'solar:bill-list-bold-duotone',
        children: [
            {
                key: 'invoice-list',
                label: 'List',
                route: { name: 'invoice.list' },
                parentKey: 'invoice'
            },
            {
                key: 'invoice-details',
                label: 'Details',
                route: { name: 'invoice.details', params: { id: '1001' } },
                parentKey: 'invoice'
            },
            {
                key: 'invoice-add',
                label: 'Create',
                route: { name: 'invoice.create' },
                parentKey: 'invoice'
            },
        ]
    },
    {
        key: 'settings',
        label: 'Settings',
        icon: 'solar:settings-bold-duotone',
        route: { name: 'settings' },
    },
    {
        key: 'users',
        label: 'Users',
        isTitle: true
    },
    {
        key: 'profile',
        label: 'Profile',
        icon: 'solar:chat-square-like-bold-duotone',
        route: { name: 'user.profile' },
    },
    {
        key: 'role',
        label: 'Roles',
        icon: 'solar:user-speak-rounded-bold-duotone',
        children: [
            {
                key: 'role-list',
                label: 'List',
                route: { name: 'role.list' },
                parentKey: 'role'
            },
            {
                key: 'role-edit',
                label: 'Edit',
                route: { name: 'role.edit', params: { id: '1001' } },
                parentKey: 'role'
            },
            {
                key: 'role-add',
                label: 'Create',
                route: { name: 'role.create' },
                parentKey: 'role'
            },
        ]
    },
    {
        key: 'permissions',
        label: 'Permissions',
        icon: 'solar:checklist-minimalistic-bold-duotone',
        route: { name: 'user.permissions' },
    },
    {
        key: 'customer',
        label: 'Customers',
        icon: 'solar:users-group-two-rounded-bold-duotone',
        children: [
            {
                key: 'customer-list',
                label: 'List',
                route: { name: 'customer.list' },
                parentKey: 'customer'
            },
            {
                key: 'customer-detail',
                label: 'Details',
                route: { name: 'customer.details', params: { id: '1001' } },
                parentKey: 'customer'
            },
        ]
    },
    {
        key: 'seller',
        label: 'Sellers',
        icon: 'solar:shop-bold-duotone',
        children: [
            {
                key: 'seller-list',
                label: 'List',
                route: { name: 'seller.list' },
                parentKey: 'seller'
            },
            {
                key: 'seller-details',
                label: 'Details',
                route: { name: 'seller.details', params: { id: '1001' } },
                parentKey: 'seller'
            },
            {
                key: 'seller-edit',
                label: 'Edit',
                route: { name: 'seller.edit', params: { id: '1001' } },
                parentKey: 'seller'
            },
            {
                key: 'seller-add',
                label: 'Create',
                route: { name: 'seller.create' },
                parentKey: 'seller'
            },
        ]
    },
    {
        key: 'Other',
        label: 'Other',
        isTitle: true
    },
    {
        key: 'coupons',
        label: 'Coupons',
        icon: 'solar:leaf-bold-duotone',
        children: [
            {
                key: 'coupons-list',
                label: 'List',
                route: { name: 'coupons.list' },
                parentKey: 'coupons'
            },
            {
                key: 'coupons-add',
                label: 'Add',
                route: { name: 'coupons.add' },
                parentKey: 'coupons'
            },

        ]
    },
    {
        key: 'review',
        label: 'Review',
        icon: 'solar:chat-square-like-bold-duotone',
        route: { name: 'coupons.review' },
    },
    {
        key: 'other-apps',
        label: 'Other Apps',
        isTitle: true
    },
    {
        key: 'apps-chat',
        icon: 'solar:chat-round-bold-duotone',
        label: 'Chat',
        route: { name: 'apps.chat' }
    },
    {
        key: 'apps-email',
        icon: 'solar:mailbox-bold-duotone',
        label: 'Email',
        route: { name: 'apps.email' }
    },
    {
        key: 'apps-calendar',
        icon: 'solar:calendar-bold-duotone',
        label: 'Calendar',
        route: { name: 'apps.calendar' },
    },
    {
        key: 'apps-todo',
        icon: 'solar:checklist-bold-duotone',
        label: 'Todo',
        route: { name: 'apps.todo' }
    },
    {
        key: 'support',
        label: 'Support',
        isTitle: true
      },
      {
        key: 'help-center',
        label: 'Help-Center',
        icon: 'solar:help-bold-duotone',
        route: { name: 'support.help-center' }
      },
      {
        key: 'faqs',
        label: 'FAQs',
        icon: 'solar:question-circle-bold-duotone',
        route: { name: 'support.faqs' }
      },
      {
        key: 'privacy-policy',
        label: 'Privacy Policy',
        icon: 'solar:document-text-bold-duotone',
        route: { name: 'support.privacy-policy' }
      },
    {
        key: 'custom',
        label: 'Custom',
        isTitle: true
    },
    {
        key: 'pages',
        label: 'Pages',
        isTitle: false,
        icon: 'solar:gift-bold-duotone',
        children: [
            {
                key: 'page-welcome',
                label: 'Welcome',
                route: { name: 'pages.welcome' },
                parentKey: 'pages'
            },
            {
                key: 'page-coming-soon',
                label: 'Coming Soon',
                route: { name: 'pages.coming-soon' },
                parentKey: 'pages'
            },
            {
                key: 'page-timeline',
                label: 'Timeline',
                route: { name: 'pages.timeline' },
                parentKey: 'pages'
            },
            {
                key: 'page-pricing',
                label: 'Pricing',
                route: { name: 'pages.pricing' },
                parentKey: 'pages'
            },
            {
                key: 'page-maintenance',
                label: 'Maintenance',
                route: { name: 'pages.maintenance' },
                parentKey: 'pages'
            },
            {
                key: 'page-404-error',
                label: '404 Error',
                route: { name: 'error.404' },
                parentKey: 'pages'
            },
            {
                key: 'page-error-404-alt',
                label: 'Error 404 (Alt)',
                route: { name: 'error.404-alt' },
                parentKey: 'pages'
            }
        ]
    },
    {
        key: 'page-authentication',
        label: 'Authentication',
        isTitle: false,
        icon: 'solar:lock-keyhole-bold-duotone',
        children: [
            {
                key: 'sign-in',
                label: 'Sign In',
                route: { name: 'auth.sign-in' },
                parentKey: 'page-authentication'
            },
            {
                key: 'signup',
                label: 'Sign Up',
                route: { name: 'auth.sign-up' },
                parentKey: 'page-authentication'
            },
            {
                key: 'reset-pass',
                label: 'Reset Password',
                route: { name: 'auth.reset-password' },
                parentKey: 'page-authentication'
            },
            {
                key: 'lock-screen',
                label: 'Lock Screen',
                route: { name: 'auth.lock-screen' },
                parentKey: 'page-authentication'
            }
        ]
    },
    {
        key: 'widgets',
        icon: 'solar:atom-bold-duotone',
        label: 'Widgets',
        route: { name: 'widgets' },
        badge: {
            text: '9+',
            variant: 'info'
        }
    },
    {
        key: 'components',
        label: 'COMPONENTS',
        isTitle: true
    },
    {
        key: 'base-ui',
        icon: 'solar:bookmark-square-bold-duotone',
        label: 'Base UI',
        children: [
            {
                key: 'base-ui-accordions',
                label: 'Accordions',
                route: { name: 'ui.accordions' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-alerts',
                label: 'Alerts',
                route: { name: 'ui.alerts' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-avatars',
                label: 'Avatars',
                route: { name: 'ui.avatars' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-badges',
                label: 'Badges',
                route: { name: 'ui.badges' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-breadcrumb',
                label: 'Breadcrumb',
                route: { name: 'ui.breadcrumb' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-buttons',
                label: 'Buttons',
                route: { name: 'ui.buttons' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-cards',
                label: 'Cards',
                route: { name: 'ui.cards' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-carousel',
                label: 'Carousel',
                route: { name: 'ui.carousel' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-collapse',
                label: 'Collapse',
                route: { name: 'ui.collapse' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-dropdowns',
                label: 'Dropdowns',
                route: { name: 'ui.dropdowns' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-list-group',
                label: 'List Group',
                route: { name: 'ui.list-group' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-modals',
                label: 'Modals',
                route: { name: 'ui.modals' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-tabs',
                label: 'Tabs',
                route: { name: 'ui.tabs' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-offcanvas',
                label: 'Offcanvas',
                route: { name: 'ui.offcanvas' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-pagination',
                label: 'Pagination',
                route: { name: 'ui.pagination' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-placeholders',
                label: 'Placeholders',
                route: { name: 'ui.placeholders' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-popovers',
                label: 'Popovers',
                route: { name: 'ui.popovers' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-progress',
                label: 'Progress',
                route: { name: 'ui.progress' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-scrollspy',
                label: 'Scrollspy',
                route: { name: 'ui.scrollspy' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-spinners',
                label: 'Spinners',
                route: { name: 'ui.spinners' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-toasts',
                label: 'Toasts',
                route: { name: 'ui.toasts' },
                parentKey: 'base-ui'
            },
            {
                key: 'base-ui-tooltips',
                label: 'Tooltips',
                route: { name: 'ui.tooltips' },
                parentKey: 'base-ui'
            }
        ]
    },
    {
        key: 'advanced-ui',
        icon: 'solar:case-round-bold-duotone',
        label: 'Advanced UI',
        children: [
            {
                key: 'advanced-ui-ratings',
                label: 'Ratings',
                route: { name: 'advanced.ratings' },
                parentKey: 'advanced-ui'
            },
            {
                key: 'advanced-ui-sweet-alert',
                label: 'Sweet Alert',
                route: { name: 'advanced.alert' },
                parentKey: 'advanced-ui'
            },
            {
                key: 'advanced-ui-swiper-slider',
                label: 'Swiper Slider',
                route: { name: 'advanced.swiper' },
                parentKey: 'advanced-ui'
            },
            {
                key: 'advanced-ui-scrollbar',
                label: 'Scrollbar',
                route: { name: 'advanced.scrollbar' },
                parentKey: 'advanced-ui'
            },
            {
                key: 'advanced-ui-toastify',
                label: 'Toastify',
                route: { name: 'advanced.toastify' },
                parentKey: 'advanced-ui'
            }
        ]
    },
    {
        key: 'charts',
        icon: 'solar:pie-chart-2-bold-duotone',
        label: 'Charts',
        children: [
            {
                key: 'charts-area',
                label: 'Area',
                route: { name: 'charts.area' },
                parentKey: 'charts'
            },
            {
                key: 'charts-bar',
                label: 'Bar',
                route: { name: 'charts.bar' },
                parentKey: 'charts'
            },
            {
                key: 'charts-bubble',
                label: 'Bubble',
                route: { name: 'charts.bubble' },
                parentKey: 'charts'
            },
            {
                key: 'charts-candl-stick',
                label: 'Candle Stick',
                route: { name: 'charts.candlestick' },
                parentKey: 'charts'
            },
            {
                key: 'charts-column',
                label: 'Column',
                route: { name: 'charts.column' },
                parentKey: 'charts'
            },
            {
                key: 'charts-heatmap',
                label: 'Heatmap',
                route: { name: 'charts.heatmap' },
                parentKey: 'charts'
            },
            {
                key: 'charts-line',
                label: 'Line',
                route: { name: 'charts.line' },
                parentKey: 'charts'
            },
            {
                key: 'charts-mixed',
                label: 'Mixed',
                route: { name: 'charts.mixed' },
                parentKey: 'charts'
            },
            {
                key: 'charts-timeline',
                label: 'Timeline',
                route: { name: 'charts.timeline' },
                parentKey: 'charts'
            },
            {
                key: 'charts-boxplot',
                label: 'Boxplot',
                route: { name: 'charts.boxplot' },
                parentKey: 'charts'
            },
            {
                key: 'charts-treemap',
                label: 'Treemap',
                route: { name: 'charts.treemap' },
                parentKey: 'charts'
            },
            {
                key: 'charts-pie',
                label: 'Pie',
                route: { name: 'charts.pie' },
                parentKey: 'charts'
            },
            {
                key: 'charts-radar',
                label: 'Radar',
                route: { name: 'charts.radar' },
                parentKey: 'charts'
            },
            {
                key: 'charts-radial-bar',
                label: 'Radial Bar',
                route: { name: 'charts.radial-bar' },
                parentKey: 'charts'
            },
            {
                key: 'charts-scatter',
                label: 'Scatter',
                route: { name: 'charts.scatter' },
                parentKey: 'charts'
            },
            {
                key: 'charts-polar-area',
                label: 'Polar Area',
                route: { name: 'charts.polar' },
                parentKey: 'charts'
            }
        ]
    },
    {
        key: 'forms',
        icon: 'solar:book-bookmark-bold-duotone',
        label: 'Forms',
        children: [
            {
                key: 'forms-basic-elements',
                label: 'Basic Elements',
                route: { name: 'forms.basic' },
                parentKey: 'forms'
            },
            {
                key: 'forms-checkbox&radio',
                label: 'Checkbox & Radio',
                route: { name: 'forms.checkbox' },
                parentKey: 'forms'
            },
            {
                key: 'forms-choice-select',
                label: 'Choice Select',
                route: { name: 'forms.select' },
                parentKey: 'forms'
            },
            {
                key: 'forms-clipboard',
                label: 'Clipboard',
                route: { name: 'forms.clipboard' },
                parentKey: 'forms'
            },
            {
                key: 'forms-flat-picker',
                label: 'Flat Picker',
                route: { name: 'forms.flat-picker' },
                parentKey: 'forms'
            },
            {
                key: 'forms-validation',
                label: 'Validation',
                route: { name: 'forms.validation' },
                parentKey: 'forms'
            },
            {
                key: 'forms-wizard',
                label: 'Wizard',
                route: { name: 'forms.wizard' },
                parentKey: 'forms'
            },
            {
                key: 'forms-file-uploads',
                label: 'File Uploads',
                route: { name: 'forms.file-uploads' },
                parentKey: 'forms'
            },
            {
                key: 'forms-editors',
                label: 'Editors',
                route: { name: 'forms.editors' },
                parentKey: 'forms'
            },
            {
                key: 'forms-input-mask',
                label: 'Input Mask',
                route: { name: 'forms.input-mask' },
                parentKey: 'forms'
            },
            {
                key: 'forms-slider',
                label: 'Slider',
                route: { name: 'forms.slider' },
                parentKey: 'forms'
            }
        ]
    },
    {
        key: 'tables',
        icon: 'solar:tuning-2-bold-duotone',
        label: 'Tables',
        children: [
            {
                key: 'tables-basic',
                label: 'Basic Tables',
                route: { name: 'tables.basic' },
                parentKey: 'tables'
            },
            {
                key: 'tables-grid-js',
                label: 'Grid JS',
                route: { name: 'tables.gridjs' },
                parentKey: 'tables'
            }
        ]
    },
    {
        key: 'icons',
        icon: 'solar:ufo-2-bold-duotone',
        label: 'Icons',
        children: [
            {
                key: 'icons-boxicons',
                label: 'Boxicons',
                route: { name: 'icons.boxicons' },
                parentKey: 'icons'
            },
            {
                key: 'icons-solar',
                label: 'Solar Icons',
                route: { name: 'icons.solar' },
                parentKey: 'icons'
            }
        ]
    },
    {
        key: 'maps',
        icon: 'solar:streets-map-point-bold-duotone',
        label: 'Maps',
        children: [
            {
                key: 'maps-google',
                label: 'Google',
                route: { name: 'maps.google' },
                parentKey: 'maps'
            },
            {
                key: 'maps-vector',
                label: 'Vector',
                route: { name: 'maps.vector' },
                parentKey: 'maps'
            }
        ]
    },
    {
        key: 'badge-menu',
        icon: 'solar:volleyball-bold-duotone',
        label: 'Badge Menu',
        badge: {
            text: '1',
            variant: 'danger'
        }
    },
    {
        key: 'menuitem',
        icon: 'solar:share-circle-bold-duotone',
        label: 'Menu Item',
        children: [
            {
                key: 'menu-item-1',
                label: 'Menu Item 1',
                parentKey: 'menuitem'
            },
            {
                key: 'menu-item-2',
                label: 'Menu Item 2',
                parentKey: 'menuitem',
                children: [
                    {
                        key: 'menu-sub-item',
                        label: 'Menu Sub Item',
                        parentKey: 'menu-item-2'
                    }
                ]
            }
        ]
    },
    {
        key: 'disabled-item',
        icon: 'solar:user-block-rounded-bold-duotone',
        label: 'Disabled Item',
        disabled: true
    }
];
