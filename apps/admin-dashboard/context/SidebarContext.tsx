"use client";

import { createContext, useContext, useState, useCallback, useMemo } from "react";

type SidebarContextValue = {
    isMobileOpen: boolean;
    openMobile: () => void;
    closeMobile: () => void;
    toggleMobile: () => void;
};

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function SidebarProvider({ children }: { children: React.ReactNode }) {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const openMobile = useCallback(() => setIsMobileOpen(true), []);
    const closeMobile = useCallback(() => setIsMobileOpen(false), []);
    const toggleMobile = useCallback(() => setIsMobileOpen((v) => !v), []);

    const value = useMemo(
        () => ({ isMobileOpen, openMobile, closeMobile, toggleMobile }),
        [isMobileOpen, openMobile, closeMobile, toggleMobile]
    );

    return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export function useSidebar() {
    const ctx = useContext(SidebarContext);
    if (!ctx) throw new Error("useSidebar must be used inside <SidebarProvider>");
    return ctx;
}
