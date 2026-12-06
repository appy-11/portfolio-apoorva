import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apoorva Sharma — Senior Full Stack Engineer",
  description:
    "Apoorva Sharma is a Senior Full Stack Engineer building scalable products, thoughtful interfaces, and reliable backend systems.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Apoorva Sharma — Senior Full Stack Engineer",
    description: "Building digital experiences. Engineering scalable solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
