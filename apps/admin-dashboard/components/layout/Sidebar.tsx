"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, ChevronDown, ChevronRight, X } from "lucide-react";
import { MenuItem, RailIcon, UserPermissions, hasPermission } from "./sidebar-types";
import { railIcons as defaultRailIcons } from "./sidebar-config";
import { useSidebar } from "../../context/SidebarContext";
import Image from "next/image";
import logo from "@repo/assets/logos/logo.png"

const badgeColorClass: Record<string, string> = {
    blue: "bg-blue-600",
    orange: "bg-orange-500",
    green: "bg-green-600",
    red: "bg-red-600",
    slate: "bg-slate-600",
};

interface SidebarProps {
    /** Optional override — defaults to the shared railIcons config. */
    railIcons?: RailIcon[];
    /** Permission keys the current user holds. Omit to show everything. */
    permissions?: UserPermissions;
}

function filterByPermission(items: MenuItem[], permissions?: UserPermissions): MenuItem[] {
    return items
        .filter((item) => hasPermission(permissions, item.permission))
        .map((item) => ({
            ...item,
            children: item.children ? filterByPermission(item.children, permissions) : undefined,
        }))
        .filter((item) => item.href || !item.children || item.children.length > 0);
}

/** Picks whichever rail's menu contains a link matching the current route. */
function findRailForPath(rails: RailIcon[], pathname: string): string | undefined {
    const matches = (items: MenuItem[]): boolean =>
        items.some(
            (item) =>
                (!!item.href && (pathname === item.href || pathname.startsWith(`${item.href}/`))) ||
                (!!item.children && matches(item.children))
        );
    return rails.find((rail) => matches(rail.menu))?.id;
}

function SidebarItem({
    item,
    pathname,
    depth = 0,
    onNavigate,
}: {
    item: MenuItem;
    pathname: string;
    depth?: number;
    onNavigate?: () => void;
}) {
    const [isOpen, setIsOpen] = useState(true);
    const Icon = item.icon;
    const isActive = !!item.href && pathname === item.href;

    const textColor = isActive
        ? item.accentColor ?? "text-white"
        : item.accentColor ?? "text-slate-300";

    const rowClasses = `flex items-center justify-between px-3 rounded-lg hover:bg-slate-800/50 transition-colors w-full ${
        depth === 0 ? "py-2.5 text-sm" : "py-2 text-xs ml-4"
    }`;

    const content = (
        <div className="flex items-center">
            <Icon
                size={depth === 0 ? 18 : 14}
                className={`mr-3 ${item.accentColor ?? "text-slate-400"}`}
            />
            <span className={item.accentColor ? `${textColor} font-medium` : textColor}>
                {item.title}
            </span>
        </div>
    );

    const trailing = (
        <div className="flex items-center gap-2">
            {item.badge && (
                <span
                    className={`${badgeColorClass[item.badge.color]} text-white text-[10px] font-bold px-2 py-0.5 rounded-full`}
                >
                    {item.badge.text}
                </span>
            )}
            {item.children &&
                item.children.length > 0 &&
                (isOpen ? (
                    <ChevronDown size={16} className="text-slate-500" />
                ) : (
                    <ChevronRight size={16} className="text-slate-500" />
                ))}
        </div>
    );

    // Group header with no direct link -> toggles children only.
    if (!item.href && item.children) {
        return (
            <div className="pt-2">
                <button onClick={() => setIsOpen(!isOpen)} className={rowClasses}>
                    {content}
                    {trailing}
                </button>
                {isOpen && item.children.length > 0 && (
                    <div className="mt-2 ml-4 mb-2 bg-[#0F1423] rounded-xl p-2 space-y-1">
                        {item.children.map((child) => (
                            <SidebarItem
                                key={child.id}
                                item={child}
                                pathname={pathname}
                                depth={depth + 1}
                                onNavigate={onNavigate}
                            />
                        ))}
                    </div>
                )}
            </div>
        );
    }

    // Plain link (leaf item, with or without a badge).
    return (
        <Link href={item.href ?? "#"} className={rowClasses} onClick={onNavigate}>
            {content}
            {trailing}
        </Link>
    );
}

export function Sidebar({ railIcons = defaultRailIcons, permissions }: SidebarProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { isMobileOpen, closeMobile } = useSidebar();

    // Rail icons the user is allowed to see at all.
    const visibleRails = useMemo(
        () => railIcons.filter((rail) => hasPermission(permissions, rail.permission)),
        [railIcons, permissions]
    );

    // Which rail is currently selected — defaults to whichever rail
    // owns a link matching the current route, else the first visible one.
    const [activeRailId, setActiveRailId] = useState<string | undefined>(
        () => findRailForPath(visibleRails, pathname) ?? visibleRails[0]?.id
    );

    const activeRail = visibleRails.find((rail) => rail.id === activeRailId) ?? visibleRails[0];
    const visibleItems = activeRail ? filterByPermission(activeRail.menu, permissions) : [];

    const handleRailClick = (rail: RailIcon) => {
        setActiveRailId(rail.id);
        if (rail.href) {
            router.push(rail.href);
            closeMobile();
        }
    };

    return (
        <>
            {/* Backdrop — mobile only, shown while the drawer is open */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={closeMobile}
                    aria-hidden="true"
                />
            )}

            <aside
                className={`
                group
                fixed
                inset-y-0
                left-0
                z-50
                h-screen
                w-[320px]
                shrink-0
                overflow-hidden
                border-r
                border-slate-800
                bg-[#0B0E17]
                text-slate-300
                transition-transform
                duration-300
                ease-in-out
                ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
                lg:sticky
                lg:top-0
                lg:z-30
                lg:w-20
                lg:translate-x-0
                lg:transition-all
                lg:hover:w-[320px]
            `}
            >
                <div className="flex h-full w-[320px]">
                    {/* Fixed icon rail — each icon selects its own menu below */}
                    <div className="w-20 shrink-0 flex flex-col items-center py-6 border-r border-slate-800 bg-[#07090E]">
                        <div className="text-2xl font-bold text-white mb-8 mt-2">ES</div>

                        <nav className="flex flex-1 flex-col items-center space-y-4">
                            {visibleRails.map((rail) => {
                                const RailIconComp = rail.icon;
                                const active = rail.id === activeRail?.id;

                                return (
                                    <button
                                        key={rail.id}
                                        type="button"
                                        onClick={() => handleRailClick(rail)}
                                        aria-label={rail.title}
                                        aria-pressed={active}
                                        className={
                                            active
                                                ? "flex h-12 w-12 items-center justify-center rounded-xl bg-[#3B82F6] text-white shadow-lg shadow-blue-900/20"
                                                : "flex h-12 w-12 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                                        }
                                    >
                                        <RailIconComp size={22} />
                                    </button>
                                );
                            })}
                        </nav>

                        <button className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors mb-4">
                            <LogOut size={22} />
                        </button>
                    </div>

                    {/* Expandable menu — swaps to whichever rail icon is active */}
                    <div className="flex-1 flex flex-col py-6 px-4 overflow-y-auto custom-scrollbar">
                        <div className="mb-8 flex items-center justify-between lg:justify-center">
                            {/* <h2 className="text-2xl font-serif text-white tracking-widest text-center flex-1">
                                {activeRail?.title ?? "ES SALES"}
                            </h2> */}

                            <div>
                                <Image src={logo} alt="logo" />
                            </div>

                            {/* Close button — mobile only */}
                            <button
                                type="button"
                                onClick={closeMobile}
                                aria-label="Close menu"
                                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <nav className="flex flex-col space-y-1">
                            {visibleItems.map((item) => (
                                <SidebarItem
                                    key={item.id}
                                    item={item}
                                    pathname={pathname}
                                    onNavigate={closeMobile}
                                />
                            ))}
                        </nav>
                    </div>
                </div>
            </aside>
        </>
    );
}
