import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DuckOps",
  description:
    "DuckOps helps developers debug problems by asking the right questions before jumping to answers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
