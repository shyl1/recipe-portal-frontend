import { Footer } from "./Footer";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { SidebarProvider } from "../../context/SidebarContext";

type AdminLayoutProps = {
    children: React.ReactNode;
};

export function AdminLayout({
    children,
}: AdminLayoutProps) {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen bg-gray-50">

                {/* Sidebar */}
                <Sidebar />

                {/* Main */}
                <div className="flex min-h-screen min-w-0 flex-1 flex-col">

                    <Header />

                    <main className="flex-1 px-4 py-6 sm:px-8">
                        {children}
                    </main>

                    <Footer />

                </div>

            </div>
        </SidebarProvider>
    );
}
