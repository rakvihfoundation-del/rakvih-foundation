import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Photo & Video Proof of Impact | RAKVIH Foundation Gallery",
  },
  description:
    "See real photos and videos from RAKVIH Foundation's meal drives, education support and community events across Bengaluru and beyond.",
  alternates: {
    canonical: "/foundation/gallery",
  },
  openGraph: {
    title: "Photo & Video Proof of Impact | RAKVIH Foundation Gallery",
    description:
      "See real photos and videos from RAKVIH Foundation's meal drives, education support and community events across Bengaluru.",
    url: "/foundation/gallery",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "RAKVIH Foundation Impact Gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo & Video Proof of Impact | RAKVIH Foundation",
    description:
      "Real photos and videos from RAKVIH Foundation's meal drives, education support and community events.",
    images: ["/rakvih-foundation.png"],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
