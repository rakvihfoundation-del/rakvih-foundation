import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Donate to General Mission Fund | RAKVIH Foundation Bengaluru",
  },
  description:
    "Contribute to RAKVIH Foundation's General Mission Fund via UPI or bank transfer. 100% transparent utilization supporting hunger relief, child education, and community welfare.",
  alternates: {
    canonical: "/foundation/genraldonate",
  },
  openGraph: {
    title: "Donate to General Mission Fund | RAKVIH Foundation Bengaluru",
    description:
      "Support RAKVIH Foundation's community welfare, meal drives, and education initiatives with 100% transparent utilization.",
    url: "/foundation/genraldonate",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "General Donation — RAKVIH Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Donate to General Mission Fund | RAKVIH Foundation",
    description:
      "Support hunger relief, education, and community welfare in Bengaluru.",
    images: ["/rakvih-foundation.png"],
  },
};

export default function GeneralDonateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
