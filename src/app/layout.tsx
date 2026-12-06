import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import localFont from 'next/font/local'

import Header from "../components/Header";
import Footer from "../components/Footer";

const calibri = localFont({
  src: [
    {
      path: './fonts/Calibri.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/Calibri.woff',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-calibri', // Optional: for Tailwind CSS
  display: 'swap',
  adjustFontFallback: 'Arial',
})

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  metadataBase: new URL("https://pchelperteam.com"),
  title: {
    default: "PCHelperTeam | IT Support & Computer Repair in LA",
    template: "%s | PCHelperTeam",
  },
  description:
    "PCHelperTeam offers IT support, computer repair, managed IT, cybersecurity and cloud services for West Los Angeles homes and businesses. Call for fast help.",
  applicationName: "PCHelperTeam",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "PCHelperTeam",
    title: "PCHelperTeam | IT Support & Computer Repair in LA",
    description:
      "PCHelperTeam offers IT support, computer repair, managed IT, cybersecurity and cloud services for West Los Angeles homes and businesses. Call for fast help.",
    images: [
      {
        url: "/android-chrome-512x512.png",
        width: 512,
        height: 512,
        alt: "PCHelperTeam logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "PCHelperTeam | IT Support & Computer Repair in LA",
    description:
      "PCHelperTeam offers IT support, computer repair, managed IT, cybersecurity and cloud services for West Los Angeles homes and businesses. Call for fast help.",
    images: ["/android-chrome-512x512.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={calibri.className} suppressHydrationWarning>
      <body className={`${calibri.className} antialiased`} 
        suppressHydrationWarning={true}>
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}