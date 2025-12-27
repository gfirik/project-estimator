import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/theme-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Freelancer Project Estimator - Calculate Project Costs with AI-Powered Architecture",
  description: "A modern, professional tool for freelancers to estimate project costs with real-time architecture visualization. Features 150+ prebuilt features, flexible pricing, and local data storage.",
  keywords: ["freelancer", "project estimator", "cost calculator", "pricing tool", "architecture diagram", "project management"],
  authors: [{ name: "Freelancer Project Estimator Contributors" }],
  creator: "Freelancer Project Estimator",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://project-estimator.app",
    title: "Freelancer Project Estimator",
    description: "Calculate project costs with real-time architecture visualization. 150+ features, flexible pricing, local storage.",
    siteName: "Freelancer Project Estimator",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelancer Project Estimator",
    description: "Calculate project costs with real-time architecture visualization",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
