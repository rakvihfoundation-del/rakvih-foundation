import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/adminfoundations",
          "/api",
          "/foundation/success",
          "/foundation/volunteer/dashboard",
          "/payment",
          "/payment-success",
          "/receipt",
          "/student",
          "/teacher",
        ],
      },
    ],
    sitemap: "https://www.rakvihfoundation.org.in/sitemap.xml",
  };
}
