import type { Metadata } from "next";
import Script from "next/script";
import { Sora, Cairo } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Analytics } from "@vercel/analytics/next";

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
      <head>
        <Script id="meta-pixel" strategy="beforeInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2593951917746458');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body className="min-h-full bg-white text-[#0B1F3A] flex flex-col">
        <noscript>
          {/* Tracking beacon must use a plain image without optimization. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2593951917746458&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
