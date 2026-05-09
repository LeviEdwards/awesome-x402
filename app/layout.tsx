import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Awesome x402 — Directory",
  description:
    "Curated directory of resources for the x402 ecosystem: specs, repos, standards, SDKs, tutorials, and community.",
  openGraph: {
    title: "Awesome x402",
    description:
      "Curated directory of resources for the x402 ecosystem: specs, repos, standards, SDKs, tutorials, and community.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
