
"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import ScrollToTop from "@/app/components/ScrollToTop/ScrollToTop";

export default function SiteShell({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const isLoginPage = pathname.startsWith("/login");

    return (
        <>
            {!isLoginPage && <Header />}

            <main className={isLoginPage ? "min-h-screen" : "min-h-screen"}>
                {children}
            </main>
            {!isLoginPage && (
                <>
                    <Footer />
                    <ScrollToTop />
                </>
            )}
        </>
    );
}
