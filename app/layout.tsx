import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "C&C Auto & Tire Connection | Brooksville, FL — Tires & Auto Repair",
  description:
    "Independent tire and auto repair shop on Broad Street in Brooksville, FL. New & used tires, oil changes, brakes, alignment, diagnostics. Family-owned since 2016. (352) 593-5922.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Black+Ops+One&family=DM+Mono:wght@400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-asphalt text-bone antialiased">
        {children}
      </body>
    </html>
  );
}
