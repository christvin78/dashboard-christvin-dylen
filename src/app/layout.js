import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";  // Sekarang file ini ADA

const geistSans = Geist({
  variable: "--font-geist-sans",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "Student Dashboard",
  description: "Next.js App Router Layout",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
