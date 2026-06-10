import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://takeastande.vercel.app"),
  title: {
    default: "ST.AN.DE — Stress Anxiety Depression Awareness",
    template: "%s — ST.AN.DE",
  },
  description:
    "Take a st.an.de to help us end the stigma of mental health conditions. ST.AN.DE is a non-profit raising awareness of mental illness and autism and providing resources and support.",
  keywords: [
    "mental health",
    "stress",
    "anxiety",
    "depression",
    "autism awareness",
    "non-profit",
    "takeastande",
  ],
  openGraph: {
    title: "ST.AN.DE — Stress Anxiety Depression Awareness",
    description:
      "End the stigma of mental health conditions. Awareness, resources and support for those affected by mental illness and autism.",
    url: "/",
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
