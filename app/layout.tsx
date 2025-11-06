import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IR Points Calculator",
  description: "Calculate the value of your Infrared Finance points",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

