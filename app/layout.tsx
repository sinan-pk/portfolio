import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammed Sinan | Portfolio",
  description:
    "Personal portfolio of Muhammed Sinan – Full Stack Developer & IoT enthusiast. Showcasing projects, skills, and my journey in tech.",
  keywords: [
    "Muhammed Sinan",
    "Sinan PK",
    "Portfolio",
    "Full Stack Developer",
    "IoT Developer",
    "Web Developer"
  ],
  authors: [{ name: "Muhammed Sinan" }],
  openGraph: {
    title: "Muhammed Sinan | Portfolio",
    description:
      "Explore my work, projects, and tech journey as a Full Stack & IoT Developer.",
    url: "https://your-portfolio-url.com",
    siteName: "Muhammed Sinan",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
