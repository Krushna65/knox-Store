import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { BagProvider } from "@/context/BagContext";
import BagDrawer from "@/components/BagDrawer";

export const metadata: Metadata = {
  title: "THE KNOX STORE | Premium Clothing Brand",
  description: "Modern minimalist clothing for the individual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <BagProvider>
          <Navbar />
          <BagDrawer />
          <div className="dune-secondary"></div>
          {children}
          <div style={{ position: 'fixed', bottom: '10px', right: '10px', fontSize: '10px', opacity: 0.3, zIndex: 10000 }}>
            THE KNOX STORE v1.1
          </div>
        </BagProvider>
      </body>
    </html>
  );
}
