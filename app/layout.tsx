import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "aos/dist/aos.css";

import Navbar from "../components/Navbar";
import StarsBackground from "../components/StarsBackground";
import Footer from "../components/Footer";
import { ThemeProvider } from "./ThemeContext";
import JerryDot from "../components/JerryDot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Upgrade Dev Portfolio",
  description: "Portfolio built using Next.js with C++ and Java highlights",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen relative`}
      >
        <ThemeProvider>
          <div className="dark:block hidden">
            <StarsBackground />
          </div>

          <Navbar />

          <main className="relative z-10 w-full max-w-5xl mx-auto py-6 px-4">
            {children}
          </main>

          <Footer />

          {/* Running dot */}
          <JerryDot />
        </ThemeProvider>
      </body>
    </html>
  );
}
