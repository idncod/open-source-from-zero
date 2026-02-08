import type { Metadata } from "next";
import "./globals.scss";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";

export const metadata: Metadata = {
    title: "Demo Shop",
    description: "A tiny Next.js shop UI built for fast cart integration demos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        </body>
        </html>
    );
}
