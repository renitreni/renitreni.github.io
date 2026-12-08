/* eslint-disable @next/next/next-script-for-ga */
import "./globals.css";
import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Layout } from "@/components";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Renier Trenuela — Senior AI Solutions Architect",
  description:
    "Senior AI Solutions Architect and AI-native full-stack technical leader with 10+ years building SaaS-grade applications with Laravel, React, Angular, PostgreSQL, and AI-assisted development.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          data-site="renier.github.io"
          src="https://api.nepcha.com/js/nepcha-analytics.js"
        ></script>
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
      </head>
      <body
        className={`${grotesk.variable} ${jetbrainsMono.variable} font-sans bg-gh-bg text-gh-text antialiased`}
      >
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
