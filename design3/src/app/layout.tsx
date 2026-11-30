import type { Metadata } from "next";
import { Figtree, Jost } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SeaVideo } from "@/components/sea-video";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const display = Jost({ subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: {
    default: "Shore GTM · Where are you stuck?",
    template: "%s · Shore GTM",
  },
  description: "Shore GTM helps B2B companies find the problem, choose what is worth fixing, and build the fix with them.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SeaVideo />
        <Header />
        {children}
        <Footer />
        {/* After the page, so its elements exist when the effects are set up. */}
        <SmoothScroll />
      </body>
    </html>
  );
}
