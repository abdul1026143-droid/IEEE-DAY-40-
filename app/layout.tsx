
import type { Metadata } from "next";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: {
    default: "NexaFlow Digital | Modern Digital Solutions",
    template: "%s | NexaFlow Digital",
  },
  description:
    "NexaFlow Digital provides modern web development, UI/UX design, mobile app development and digital consulting services.",
  keywords: [
    "Web Development",
    "UI/UX Design",
    "Mobile App Development",
    "Digital Solutions",
  ],
  openGraph: {
    title: "NexaFlow Digital",
    description:
      "Transform your ideas into powerful digital experiences.",
    type: "website",
    siteName: "NexaFlow Digital",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white">

        <Navbar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />

      </body>
    </html>
  );
}
