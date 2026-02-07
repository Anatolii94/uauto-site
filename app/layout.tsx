// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UAuto — Car Prep & Diagnostics in Charleston, SC",
  description:
    "UAuto provides professional pre-sale car preparation, light cosmetic work and diagnostics in Charleston, SC.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
