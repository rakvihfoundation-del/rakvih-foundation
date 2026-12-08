// src/app/foundation/page.tsx
import type { Metadata } from "next";
import { supabaseAdmin } from "@/lib/supabase-admin";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "RAKVIH Foundation | Donate Meals, Education & Healthcare — Bengaluru NGO",
  },
  description:
    "RAKVIH Foundation is a transparent NGO in Bengaluru delivering meals, education & healthcare item-by-item. 48,200+ meals served, 3,150+ families supported. See the cost, then donate.",
  keywords: [
    "donate food NGO Bangalore",
    "NGO in Bengaluru",
    "sponsor a meal India",
    "transparent donation platform",
    "item-level donation NGO",
    "CSR partner NGO Bangalore",
    "food drive NGO",
  ],
  alternates: {
    canonical: "/foundation",
  },
  openGraph: {
    title: "RAKVIH Foundation | Donate Meals, Education & Healthcare — Bengaluru NGO",
    description:
      "Transparent NGO in Bengaluru delivering meals, education & healthcare item-by-item. 48,200+ meals served, 3,150+ families supported.",
    url: "/foundation",
    images: [
      {
        url: "/rakvih-foundation.png",
        width: 1200,
        height: 630,
        alt: "RAKVIH Foundation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAKVIH Foundation | Donate Meals, Education & Healthcare — Bengaluru NGO",
    description:
      "Transparent NGO in Bengaluru delivering meals, education & healthcare item-by-item.",
    images: ["/rakvih-foundation.png"],
  },
};


export const revalidate = 60;

type CauseCategory = {
  id: number;
  title: string;
  description: string | null;
  created_at: string;
};

type GalleryItem = {
  id: number;
  title: string;
  category: string;
  image_url: string;
  created_at: string;
};

async function getCauses(): Promise<CauseCategory[]> {
  if (!supabaseAdmin) return [];
  const { data, error } = await supabaseAdmin
    .from("cause_categories")
    .select("*")
    .order("created_at", { ascending: true })
    .limit(4);

  if (error) {
    console.error("Failed to load cause_categories:", error.message);
    return [];
  }
  return data ?? [];
}

async function getGallery(): Promise<GalleryItem[]> {
  if (!supabaseAdmin) return [];
  const { data, error } = await supabaseAdmin
    .from("gallery")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(4);

  if (error) {
    console.error("Failed to load gallery:", error.message);
    return [];
  }
  return data ?? [];
}

const ngoSchema = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "RAKVIH Foundation",
  url: "https://www.rakvihfoundation.org.in/foundation",
  logo: "https://www.rakvihfoundation.org.in/rakvih-foundation.png",
  description:
    "RAKVIH Foundation is a transparent NGO in Bengaluru delivering meals, education, child welfare, animal welfare, and healthcare item-by-item.",
  email: "rakvihfoundation@gmail.com",
  telephone: "+91-82963-92047",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Yelahanka",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    postalCode: "560064",
    addressCountry: "IN",
  },
  areaServed: "IN",
};

export default async function HomePage() {
  const [causes, gallery] = await Promise.all([getCauses(), getGallery()]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ngoSchema) }}
      />
      <HomeClient causes={causes} gallery={gallery} />
    </>
  );
}
