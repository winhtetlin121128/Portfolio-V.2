import type { Metadata } from "next";
import LocalFont from 'next/font/local';
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const InterLocal = LocalFont({
  src: "./fonts/Inter.ttf",
  variable : "--font-inter",
  display : "swap"
})

const LilitaOne = LocalFont({
  src: "./fonts/LilitaOne-Regular.ttf",
  variable: "--font-LilitaOne",
  display : "swap"
})

export const metadata: Metadata = {
  title: "Win Htet Lin",
  description: "",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", InterLocal.variable, "font-sans", geist.variable, LilitaOne.variable)}
    >
      <body className="min-h-full flex flex-col bg-[#000000]">{children}</body>
    </html>
  );
}
