import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rehearz — Your AI Stage Coach",
  description:
    "Practice your pitch against an AI that reads your actual deck and asks the questions your toughest audience will. Upload. Rehearse. Win.",
  openGraph: {
    title: "Rehearz — Your AI Stage Coach",
    description:
      "Practice your pitch against an AI that reads your actual deck and interrogates you like your toughest audience.",
    url: "https://rehearz.io",
    siteName: "Rehearz",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0A0B0F] text-[#F0F2FF]`}
      >
        {children}
      </body>
    </html>
  );
}
