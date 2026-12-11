import type { Metadata } from "next";
import { IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";

// Newsreader is a text serif drawn for long reading: it gives the name and headings a printed-CV voice.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

// IBM Plex Sans keeps dense bullet lists and dates legible, and comes from an engineering tradition.
const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Patrick Clery · Full-Stack Tech Lead",
  description:
    "Full-stack tech lead, building software since 2004. I've led AI adoption at every step of shipping production software, across multiple companies. Montreal, Canada.",
  openGraph: {
    title: "Patrick Clery · Full-Stack Tech Lead",
    description:
      "Full-stack tech lead, building software since 2004. I've led AI adoption at every step of shipping production software, across multiple companies.",
    url: "https://patrickclery.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${newsreader.variable} ${plex.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
