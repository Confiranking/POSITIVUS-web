import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Positivus",
    template: '% | my-Assets'
  },

  description: "Navigating the digital landscape for success",

  openGraph: {
    title: "Positivus",
    description: "I build what's on your mind",
    url: 'localhost/3000',
    siteName: 'Positivus-web',

    images: [
      {
        url: 'https://positivus-web-seven.vercel.app/Icon.svg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_NG',
    type: 'website'
  },


  icons: {
    icon: '/icon.ico'
  }



};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        {children}
        </body>
    </html>
  );
}
