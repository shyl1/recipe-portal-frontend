"use client";

import { Bell, Menu, User } from "lucide-react";
import { useSidebar } from "../../context/SidebarContext";

export function Header() {
    const { toggleMobile } = useSidebar();

    return (
        <header className="sticky top-0 z-40 h-20 border-b border-gray-200 bg-white">
            <div className="flex h-full items-center justify-between lg:justify-end px-4 sm:px-8">

                {/* Left side — hamburger, mobile only */}
                <button
                    type="button"
                    onClick={toggleMobile}
                    aria-label="Toggle menu"
                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
                >
                    <Menu size={22} />
                </button>

                {/* Right side */}
                <div className="flex items-center gap-4">

                    <button className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                        <Bell size={20} />

                        <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
                            <User size={20} className="text-gray-500" />
                        </div>

                        <div className="hidden sm:block">
                            <p className="text-sm font-semibold text-gray-800">
                                Admin
                            </p>

                            <p className="text-xs text-gray-500">
                                Administrator
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </header>
    );
}
