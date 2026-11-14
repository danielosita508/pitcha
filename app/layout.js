import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Providers from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pitcha - Your AI co-founder, AI judge and AI salesman in one",
  description: "African startup and hackathon pitch acceleration suite on Stellar Testnet.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <Providers>{children}</Providers>
        </Suspense>
      </body>
    </html>
  );
}
