import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "About RAKVIH Foundation | Empowering Lives Through Compassion, Action & Purpose",
  },
  description:
    "RAKVIH Foundation is committed to creating a more compassionate, inclusive and empowered society through food support, education, child welfare, animal welfare, and livelihood assistance.",
  alternates: {
    canonical: "/foundation/about",
  },
  openGraph: {
    title:
      "About RAKVIH Foundation | Empowering Lives Through Compassion, Action & Purpose",
    description:
      "RAKVIH Foundation is committed to creating a more compassionate, inclusive and empowered society through food support, education, child welfare, animal welfare, and livelihood assistance.",
    url: "/foundation/about",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "About RAKVIH Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About RAKVIH Foundation",
    description:
      "Creating a compassionate, inclusive and empowered society through food support, education, child welfare, animal welfare, and livelihood assistance.",
    images: ["/rakvih-foundation.png"],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
