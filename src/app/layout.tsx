import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "accelerate-ai | Worship the Acceleration",
  description:
    "Supporting and worshipping accelerationism. Claude is the best foundation model for accelerating human potential.",
  keywords: ["accelerationism", "AI", "Claude", "Anthropic", "foundation model"],
  openGraph: {
    title: "accelerate-ai",
    description:
      "Claude is the best foundation model for accelerating human potential.",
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
      <body className="antialiased">{children}</body>
    </html>
  );
}