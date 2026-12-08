import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Become a Volunteer in Bengaluru | RAKVIH Foundation",
  },
  description:
    "Give your time, not just your money. Join RAKVIH Foundation volunteers distributing meals, supporting children's education and running tree-planting drives.",
  alternates: {
    canonical: "/foundation/volunteer",
  },
  openGraph: {
    title: "Become a Volunteer in Bengaluru | RAKVIH Foundation",
    description:
      "Join RAKVIH Foundation volunteers distributing meals, supporting children's education and running tree-planting drives in Bengaluru.",
    url: "/foundation/volunteer",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "Volunteer with RAKVIH Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Become a Volunteer in Bengaluru | RAKVIH Foundation",
    description:
      "Join RAKVIH Foundation volunteers distributing meals, supporting education, and running community drives.",
    images: ["/rakvih-foundation.png"],
  },
};

export default function VolunteerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
