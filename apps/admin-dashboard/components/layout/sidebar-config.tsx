import {
    Home,
    Globe,
    Settings,
    User,
    Monitor,
    Check,
    LayoutDashboard,
    Users,
    DollarSign,
    Package,
} from "lucide-react";
import { MenuItem, RailIcon } from "./sidebar-types";

/**
 * Menu shown when the "Home" rail icon is active.
 * This is the sales/products menu you already had.
 */
const homeMenu: MenuItem[] = [
    {
        id: "permission",
        title: "Manage Permission",
        href: "/permission",
        icon: Monitor,
        permission: "permission.view",
    },
    {
        id: "pos",
        title: "POS SALE",
        href: "/pos",
        icon: Check,
        permission: "pos.view",
    },
    {
        id: "dashboard",
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        permission: "dashboard.view",
        accentColor: "text-orange-500",
    },
    {
        id: "customers",
        title: "Manage Customers",
        href: "/customers",
        icon: Users,
        permission: "customers.view",
    },
    {
        id: "payment",
        title: "Payment",
        icon: DollarSign,
        permission: "payment.view",
    },
    {
        id: "products",
        title: "Manage Products",
        icon: Package,
        permission: "products.view",
        accentColor: "text-cyan-400",
        children: [
            {
                id: "products-list",
                title: "Product List",
                href: "/products/list",
                icon: Package,
                permission: "products.list.view",
            },
            {
                id: "products-orders",
                title: "Purchase Orders",
                href: "/products/orders",
                icon: Package,
                permission: "products.orders.view",
            },
            {
                id: "products-auth-grv",
                title: "Authorise GRV",
                href: "/products/auth-grv",
                icon: Package,
                permission: "products.authGrv.view",
                badge: { text: "1", color: "blue" },
            },
            {
                id: "products-po-grv",
                title: "Purchase Order To GRV",
                href: "/products/po-grv",
                icon: Package,
                permission: "products.poGrv.view",
                badge: { text: "0", color: "orange" },
            },
            {
                id: "products-return",
                title: "Return GRV",
                href: "/products/return",
                icon: Package,
                permission: "products.return.view",
            },
        ],
    },
];

/**
 * Placeholder menus for the other three rail icons — swap these
 * item lists for whatever each section should actually show.
 */
const globalMenu: MenuItem[] = [
    {
        id: "global-branches",
        title: "Branches",
        href: "/global/branches",
        icon: Globe,
        permission: "global.branches.view",
    },
    {
        id: "global-currencies",
        title: "Currencies",
        href: "/global/currencies",
        icon: DollarSign,
        permission: "global.currencies.view",
    },
];

const settingsMenu: MenuItem[] = [
    {
        id: "settings-general",
        title: "General Settings",
        href: "/settings/general",
        icon: Settings,
        permission: "settings.general.view",
    },
    {
        id: "settings-roles",
        title: "Roles & Permissions",
        href: "/settings/roles",
        icon: Monitor,
        permission: "settings.roles.view",
    },
];

const profileMenu: MenuItem[] = [
    {
        id: "profile-info",
        title: "My Profile",
        href: "/profile",
        icon: User,
        permission: "profile.view",
    },
    {
        id: "profile-security",
        title: "Security",
        href: "/profile/security",
        icon: Monitor,
        permission: "profile.security.view",
    },
];

/**
 * Single source of truth for the sidebar. Each rail icon carries its
 * own permission gate and its own `menu` — select a rail icon to
 * show that menu in the expanded panel. Add a new rail icon by
 * pushing another object here; no component changes needed.
 */
export const railIcons: RailIcon[] = [
    {
        id: "home",
        title: "ES SALES",
        icon: Home,
        permission: "home.view",
        // href: "/dashboard",
        menu: homeMenu,
    },
    {
        id: "global",
        title: "Global",
        icon: Globe,
        permission: "global.view",
        menu: globalMenu,
    },
    {
        id: "settings",
        title: "Settings",
        icon: Settings,
        permission: "settings.view",
        menu: settingsMenu,
    },
    {
        id: "profile",
        title: "Profile",
        icon: User,
        permission: "profile.view",
        menu: profileMenu,
    },
];
