import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import "@rainbow-me/rainbowkit/styles.css";
import { Providers } from "@/Providers";

export const metadata: Metadata = {
  title: "ChainLocked",
  description:
    "A platform where users unlock exclusive content (articles, videos, resources) only if their connected wallet holds a particular NFT or ERC-20 token.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
