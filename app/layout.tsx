import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  title: "House of Piano Music Academy | Chennai",
  description:
    "Piano, keyboard, guitar, drums, vocals, music theory and sound engineering classes in Chennai. Book a free demo class at House of Piano Music Academy.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={oswald.variable}>{children}</body>
    </html>
  );
}
