import type { Metadata } from "next";

import { IMAGES, SITE } from "@/lib/constants";

type MetadataOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function buildMetadata({
  title,
  description,
  path = "",
  image = IMAGES.hero
}: MetadataOptions): Metadata {
  const url = `${SITE.url}${path}`;

  return {
    title,
    description,
    keywords: [
      "Yum Yard",
      "Tacloban restaurant",
      "comfort food",
      "best burgers",
      "restaurant reservations",
      "food delivery"
    ],
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "en_PH",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    },
    alternates: {
      canonical: url
    }
  };
}
