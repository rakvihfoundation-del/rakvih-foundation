import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "CSR Partnership India | Item-Level Impact Reporting — RAKVIH Foundation",
  },
  description:
    "Run your CSR budget through a model that reports back. Partner with RAKVIH Foundation for item-level impact tracking instead of a year-end summary.",
  alternates: {
    canonical: "/foundation/csr", // Fixed from /csr!
  },
  openGraph: {
    title: "CSR Partnership India | Item-Level Impact Reporting — RAKVIH Foundation",
    description:
      "Partner with RAKVIH Foundation for item-level CSR impact tracking in Bengaluru.",
    url: "/foundation/csr",
    images: [{ url: "/rakvih-foundation.png", width: 1200, height: 630, alt: "RAKVIH Foundation CSR" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSR Partnership India | RAKVIH Foundation",
    description:
      "Partner with RAKVIH Foundation for item-level CSR impact tracking.",
    images: ["/rakvih-foundation.png"],
  },
};

export default function CSRLayout({ children }: { children: React.ReactNode }) {
  return children;
}
