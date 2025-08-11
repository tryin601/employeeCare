import type { Metadata } from "next";
import React from 'react';
import { Open_Sans, Bree_Serif } from "next/font/google";
import "./globals.css";
import { ConsentProvider } from "@/lib/contexts/ConsentContext";
// Sticky banner removed - redundant with existing consent modal

// design.md Section 3.2 - Typography specifications
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

const breeSerif = Bree_Serif({
  variable: "--font-bree-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EmployeeCare - Home Health Caregiver Wellness",
  description: "Privacy-first wellness platform for Canadian home health caregivers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} ${breeSerif.variable} antialiased bg-greyscale-100`}
      >
        <ConsentProvider>
          <main className="min-h-screen">
            {children}
          </main>
        </ConsentProvider>
      </body>
    </html>
  );
}
