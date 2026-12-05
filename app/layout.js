import { Suspense } from "react";
import "./globals.css";
import { PitchaProvider } from "@/components/PitchaContext";

export const metadata = {
  title: "Pitcha — Grow & Expand Your Business Idea",
  description: "Simple tools to test your business idea, plan your pricing and profit, practice tough questions, and build a clear presentation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <PitchaProvider>{children}</PitchaProvider>
        </Suspense>
      </body>
    </html>
  );
}
