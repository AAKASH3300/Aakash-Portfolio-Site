import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import Sidebar from "@/components/layout/Sidebar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
    metadataBase: new URL("https://yourportfolio.com"),
    title: {
        default: "Portfolio | Full-Stack Developer",
        template: "%s | Full-Stack Developer",
    },
    description: "Professional portfolio showcasing my work as a Full-Stack Developer and DevOps Engineer. Building scalable web applications and cloud infrastructure.",
    keywords: ["Full-Stack", "Developer", "DevOps", "Portfolio", "Next.js", "React", "TypeScript", "Tailwind CSS"],
    authors: [{ name: "Your Name", url: "https://yourportfolio.com" }],
    creator: "Your Name",
    openGraph: {
        title: "Portfolio | Full-Stack Developer",
        description: "Professional portfolio showcasing my work in Full-Stack Development and DevOps.",
        url: "https://yourportfolio.com",
        siteName: "Portfolio",
        locale: "en_US",
        type: "website",
        images: [
            {
                url: "/og-image.jpg", // Create this image later or assume it exists
                width: 1200,
                height: 630,
                alt: "Portfolio Preview",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Portfolio | Full-Stack Developer",
        description: "Professional portfolio showcasing my work in Full-Stack Development and DevOps.",
        creator: "@yourhandle",
        images: ["/og-image.jpg"], // Create this image later or assume it exists
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

import { ThemeProvider } from "@/components/providers/ThemeProvider";
import ScrollToTop from "@/components/ui/ScrollToTop";

// ... previous imports ...

// ... metadata ...

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth" suppressHydrationWarning>
            <body className={`${inter.variable} font-sans bg-background text-foreground antialiased`}>
                <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
                    <Sidebar />
                    <main className="min-h-screen lg:pl-[90px] transition-all duration-300">
                        {children}
                    </main>
                    <div className="lg:pl-[90px] transition-all duration-300">
                        <Footer />
                    </div>
                    <ScrollToTop />
                    <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID || ""} />
                </ThemeProvider>
            </body>
        </html>
    );
}
