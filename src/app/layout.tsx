import type { Metadata } from "next";
import { Sora, Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wasl Agency | Connect Your Business to the Future",
  description:
    "Wasl Agency (وصل) is an AI automation agency based in Egypt helping small and medium-sized businesses automate repetitive tasks, improve customer communication, and build smarter systems.",
  keywords: [
    "Wasl Agency",
    "وصل",
    "AI Automation Agency Egypt",
    "n8n Automation",
    "AI Chatbots",
    "Business Process Automation",
    "API Integrations",
  ],
  openGraph: {
    title: "Wasl Agency | Connect Your Business to the Future",
    description:
      "We build intelligent automation systems, AI-powered assistants, and seamless integrations that help businesses save time and work smarter.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${sora.variable} ${cairo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-white text-[#0B1F3A] flex flex-col">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
