import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AVENO | Software Company | AI | Mobile Apps | SaaS",
  description:
    "AVENO develops modern mobile applications, AI solutions, SaaS platforms, and digital products for users and businesses worldwide.",
  keywords: ["AVENO", "Software Company", "AI", "SaaS", "Mobile Apps", "Android", "PDF Tools", "Doxera", "India"],
  metadataBase: new URL("https://aveno.in"),
  openGraph: {
    title: "AVENO — Build. Publish. Grow.",
    description: "Thoughtful apps, AI products, and software for people everywhere.",
    url: "https://aveno.in",
    siteName: "AVENO",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
