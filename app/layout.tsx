import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Question log",
  description: "Log practice questions and see what kind of mistake keeps coming back.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
