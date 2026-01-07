import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ChatButton from "@/components/ChatButton";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Auto Bed - Luxury that makes life easier",
  description: "Auto Bed is a smart, Alexa controlled bed that automatically makes itself and adjusts temperature for personalized comfort.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">{children}</main>
          <Footer />
          <BackToTop />
          <ChatButton />
        </ThemeProvider>
      </body>
    </html>
  );
}

