import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skycyte Medical | Thoughtful Supplies for Better Care",
  description:
    "Quality medical supplies and equipment, thoughtfully sourced for the people who care for us all. Explore Skycyte Medical's product range and meet our team.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
