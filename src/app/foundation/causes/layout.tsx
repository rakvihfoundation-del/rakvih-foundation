import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "Ways to Give | Donate to a Cause — Food, Child, Education & Events | RAKVIH Foundation",
  },
  description:
    "Choose exactly what you fund — a meal, a schoolbook, a health checkup. See the cost, sponsor it directly, and get proof it reached someone. Donate to a cause with RAKVIH Foundation.",
  alternates: {
    canonical: "/foundation/causes",
  },
  openGraph: {
    title:
      "Ways to Give | Donate to a Cause — Food, Child, Education & Events | RAKVIH Foundation",
    description:
      "Choose exactly what you fund — a meal, a schoolbook, a health checkup. See the cost, sponsor it directly, and get proof it reached someone.",
    url: "/foundation/causes",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "Ways to Give — RAKVIH Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ways to Give | RAKVIH Foundation",
    description:
      "Sponsor a meal, schoolbook, or health checkup directly with item-level proof of impact.",
    images: ["/rakvih-foundation.png"],
  },
};

export default function CausesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
