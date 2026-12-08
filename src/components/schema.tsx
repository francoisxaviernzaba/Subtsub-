"use client";

import { useEffect } from "react";

type FAQ = { question: string; answer: string };

export function FAQSchema({ faqs }: { faqs: FAQ[] }) {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, [faqs]);

  return null;
}

export function OrganizationSchema() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "SUB2SUB",
      description: "Free directory for discovering YouTube creators and videos.",
      url: process.env.NEXTAUTH_URL || "https://sub2sub.com",
      logo: `${process.env.NEXTAUTH_URL || "https://sub2sub.com"}/icon.svg`,
      sameAs: [],
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);
  return null;
}

export function WebApplicationSchema() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "SUB2SUB",
      description: "Discover YouTube creators and share creator-owned videos in a free directory. Listings do not guarantee engagement.",
      url: process.env.NEXTAUTH_URL || "https://sub2sub.com",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free to use",
      },
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);
  return null;
}
