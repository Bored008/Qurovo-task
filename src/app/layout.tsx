import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ABC Healthcare AI — Sign In",
  description:
    "Smart, accessible, and personalized healthcare for everyone. Sign in or create an account.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#131d3b] font-sans text-[#101626] flex flex-col">
        {children}
      </body>
    </html>
  );
}
