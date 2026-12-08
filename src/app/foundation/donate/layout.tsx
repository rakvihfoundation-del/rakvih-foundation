import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Sponsor a Cause | Direct Item-Level Donation — RAKVIH Foundation",
  },
  description:
    "Sponsor meals, child care kits, education support, or community drives directly with RAKVIH Foundation in Bengaluru. See the exact per-person cost and get photo proof.",
  alternates: {
    canonical: "/foundation/donate",
  },
  openGraph: {
    title: "Sponsor a Cause | Direct Item-Level Donation — RAKVIH Foundation",
    description:
      "Choose how many people to support, see the exact cost, and donate directly to RAKVIH Foundation in Bengaluru.",
    url: "/foundation/donate",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "Donate to RAKVIH Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sponsor a Cause | RAKVIH Foundation",
    description:
      "Direct item-level sponsorship with photo proof in Bengaluru.",
    images: ["/rakvih-foundation.png"],
  },
};

export default function DonateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
