import "./globals.css";
// import { Inter } from 'next/font/google'

// const inter = Inter({ subsets: ['latin'] })

import PortfolioPage from "./PortfolioPage";

export const metadata = {
  title: "Poovarasan S | Software Development Engineer",
  description:
    "AI agents, real-time voice applications, React and TypeScript engineer portfolio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PortfolioPage />
      </body>
    </html>
  );
}
