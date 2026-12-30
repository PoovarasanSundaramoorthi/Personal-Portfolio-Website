import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Poovarasan S | Software Development Engineer",
  description:
    "AI agents, real-time voice applications, React and TypeScript engineer portfolio.",
  keywords: [
    "Poovarasan S",
    "Software Development Engineer",
    "AI Agents",
    "Real-Time Voice",
    "React",
    "TypeScript",
    "Next.js",
    "Three.js",
  ],
  openGraph: {
    title: "Poovarasan S | Software Development Engineer",
    description:
      "AI agents, real-time voice applications, React and TypeScript engineer portfolio.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
