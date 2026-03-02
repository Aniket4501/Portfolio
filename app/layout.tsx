import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Portfolio | Frontend Engineer & UI/UX Designer",
  description:
    "A frontend engineer passionate about building beautiful, user-centric digital experiences. Specializing in React, Next.js, and modern web development.",
  keywords: ["frontend engineer", "web developer", "UI/UX designer", "React", "Next.js", "portfolio"],
  openGraph: {
    title: "Portfolio | Frontend Engineer & UI/UX Designer",
    description:
      "A frontend engineer passionate about building beautiful, user-centric digital experiences.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | Frontend Engineer & UI/UX Designer",
    description:
      "A frontend engineer passionate about building beautiful, user-centric digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-purple focus:text-white focus:rounded-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
