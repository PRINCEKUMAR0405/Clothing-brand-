import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SM Clothing - Premium Fashion Store",
  description: "Discover the latest trends in fashion and clothing at SM Clothing. Shop men's, women's, and kids' fashion online.",
  keywords: ["fashion", "clothing", "online shopping", "SM Clothing", "India"],
  openGraph: {
    title: "SM Clothing - Premium Fashion Store",
    description: "Discover the latest trends in fashion and clothing",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
