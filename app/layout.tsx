import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scaler AI Career Outcomes Navigator",
  description:
    "A Gemini-powered prototype that turns a short chat into a structured career outcomes report for Scaler leads.",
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
