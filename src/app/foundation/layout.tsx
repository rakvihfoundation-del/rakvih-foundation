import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import FoundationNavbar from "@/components/foundation/FoundationNavbar";
import FoundationFooter from "@/components/foundation/FoundationFooter";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "RAKVIH Foundation | Donate Meals, Education & Healthcare — Bengaluru NGO",
    template: "%s | RAKVIH Foundation",
  },
  description:
    "RAKVIH Foundation is a transparent NGO in Bengaluru delivering meals, education & healthcare item-by-item. See the cost, then donate.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "RAKVIH Foundation",
    url: "/foundation",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "RAKVIH Foundation — Transparent NGO in Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/rakvih-foundation.png"],
  },
};

export default function FoundationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex min-h-screen flex-col overflow-x-clip bg-[#F8FAF0] text-slate-900 dark:bg-black dark:text-neutral-100 ${display.variable}`}
    >
      <FoundationNavbar />
      <main className="w-full flex-1 pt-[76px] overflow-x-clip">
        {children}
      </main>
      <FoundationFooter />
    </div>
  );
}
