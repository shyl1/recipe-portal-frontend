import { LucideIcon } from "lucide-react";

/** A small badge shown next to a menu item (e.g. pending counts). */
export interface MenuBadge {
    text: string;
    color: "blue" | "orange" | "green" | "red" | "slate";
}

/**
 * A single sidebar entry inside a rail icon's menu. Can be a plain
 * link, a non-navigating group toggle (no href, has children), or a
 * nested submenu item.
 */
export interface MenuItem {
    id: string;
    title: string;
    href?: string;
    icon: LucideIcon;
    /** Permission key required to see this item, e.g. "products.view". */
    permission?: string;
    badge?: MenuBadge;
    children?: MenuItem[];
    /** Tailwind text color class for a "special" item (e.g. Dashboard). */
    accentColor?: string;
}

/**
 * One icon in the fixed left rail. Selecting it swaps which `menu`
 * is shown in the expanded panel — this is what links the rail icon
 * to "the sidebar items that belong to it".
 */
export interface RailIcon {
    id: string;
    title: string;
    icon: LucideIcon;
    /** Permission key required to see this rail icon at all. */
    permission?: string;
    /** Optional route to navigate to when clicked, in addition to selecting it. */
    href?: string;
    /** The menu items shown below when this rail icon is active. */
    menu: MenuItem[];
}

export type UserPermissions = string[];

export function hasPermission(
    permissions: UserPermissions | undefined,
    required?: string
): boolean {
    if (!required) return true;
    if (!permissions) return true; // no list supplied -> show everything (dev mode)
    if (permissions.includes("*")) return true;
    return permissions.includes(required);
}
