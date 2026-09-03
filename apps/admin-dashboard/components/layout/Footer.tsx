export function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="flex min-h-14 items-center justify-between px-8 text-sm text-gray-500">
                <p>
                    © {new Date().getFullYear()} ES Sales. All rights reserved.
                </p>

                <p>
                    Admin Dashboard
                </p>
            </div>
        </footer>
    );
}