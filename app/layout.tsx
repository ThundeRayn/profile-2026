import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shirong // AI & Robotics",
  description: "Graduate applicant profile — AI & Robotics Systems",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="scanline-overlay" />
        {children}
      </body>
    </html>
  );
}
