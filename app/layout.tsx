import type { Metadata } from "next";
import "@fontsource/outfit/400.css";
import "@fontsource/outfit/500.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/instrument-serif/400-italic.css";
import { PaypulseProvider } from "@/lib/level-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "PayPulse — Save big. Rise higher. Pitch freely.",
  description:
    "Level-based online banking prototype uniting everyday money tools with investor pitch rooms.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--pp-cloud-ui)] text-[var(--pp-text)] antialiased">
        <PaypulseProvider>{children}</PaypulseProvider>
      </body>
    </html>
  );
}
