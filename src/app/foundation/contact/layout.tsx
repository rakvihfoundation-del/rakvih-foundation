import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "Contact RAKVIH Foundation | Bengaluru NGO — Let's Make a Difference Together",
  },
  description:
    "Contact RAKVIH Foundation in Yelahanka, Bangalore. Connect with our team for donations, volunteering, CSR partnerships, or cause inquiries. Call 82963 92047 or email rakvihfoundation@gmail.com.",
  alternates: {
    canonical: "/foundation/contact",
  },
  openGraph: {
    title:
      "Contact RAKVIH Foundation | Bengaluru NGO — Let's Make a Difference Together",
    description:
      "Connect with RAKVIH Foundation in Yelahanka, Bangalore for donations, volunteering, CSR partnerships, or cause inquiries.",
    url: "/foundation/contact",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "Contact RAKVIH Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact RAKVIH Foundation | Bengaluru NGO",
    description:
      "Connect with our team in Yelahanka, Bangalore for donations, volunteering, or CSR partnerships.",
    images: ["/rakvih-foundation.png"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
