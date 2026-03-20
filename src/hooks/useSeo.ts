import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { COMPANY } from "../config/company";

type SeoConfig = {
  title: string;
  description: string;
  keywords: string;
};

const baseUrl =
  (typeof window !== "undefined" && window.location?.origin) || "https://urdinfratech.com";

const seoByRoute: Record<string, SeoConfig> = {
  "/": {
    title: `${COMPANY.name} | Construction, Architecture & Interior Services in Bihar`,
    description:
      "URD Infratech delivers architecture, construction with material, interior design, and project execution services across Bihar.",
    keywords:
      "URD Infratech, construction company Bihar, architecture services Gaya, interior design Bihar, house construction",
  },
  "/about": {
    title: `About ${COMPANY.name} | Trusted Construction Partner`,
    description:
      "Know the story, mission, vision, and expert team behind URD Infratech India Pvt Ltd.",
    keywords:
      "about URD Infratech, construction company profile, Bihar builders team, architecture experts",
  },
  "/services": {
    title: `${COMPANY.name} Services | Planning, Permits, Loans, Tender & Material`,
    description:
      "Explore end-to-end services including 2D/3D planning, permits, surveying, costing, government tender works, and material supply.",
    keywords:
      "construction services Bihar, 2D 3D house planning, permit approval, land survey, BOQ costing",
  },
  "/projects": {
    title: `${COMPANY.name} Projects | Ongoing and Completed Construction Work`,
    description:
      "View URD Infratech’s completed and ongoing projects with project details, location, and progress.",
    keywords:
      "construction projects Bihar, completed projects, ongoing projects, URD Infratech portfolio",
  },
  "/blog": {
    title: `${COMPANY.name} Blog | Construction Insights and Guides`,
    description:
      "Read practical construction, architecture, and material planning insights from URD Infratech.",
    keywords:
      "construction blog India, home building guide, architecture blog Bihar, material tips",
  },
  "/contact": {
    title: `Contact ${COMPANY.name} | Get Quote via WhatsApp and Email`,
    description:
      "Connect with URD Infratech for project consultation via WhatsApp, phone, or email.",
    keywords:
      "contact URD Infratech, construction quote Bihar, WhatsApp construction consultation",
  },
};

const ensureMetaTag = (name: string, content: string, attr: "name" | "property" = "name") => {
  let meta = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attr, name);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
};

const ensureCanonicalLink = (href: string) => {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
};

const setStructuredData = (path: string) => {
  const schemaId = "urd-website-schema";
  const existing = document.getElementById(schemaId);
  if (existing) existing.remove();

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY.legalName,
    alternateName: `${COMPANY.name} (${COMPANY.unitName})`,
    image: `${baseUrl}${COMPANY.logoPath}`,
    url: `${baseUrl}${path}`,
    telephone: COMPANY.phoneDisplay,
    email: COMPANY.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Mahamaya Place and Hotel, Bakrour",
      addressLocality: "Gaya",
      addressRegion: "Bihar",
      postalCode: "824231",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: COMPANY.geo.lat,
      longitude: COMPANY.geo.lng,
    },
    sameAs: [COMPANY.oldWebsite],
    areaServed: ["Bihar", "India"],
  };

  const script = document.createElement("script");
  script.id = schemaId;
  script.type = "application/ld+json";
  script.text = JSON.stringify(schema);
  document.head.appendChild(script);
};

export const useSeo = () => {
  const location = useLocation();

  useEffect(() => {
    const config = seoByRoute[location.pathname] || seoByRoute["/"];
    const canonical = `${baseUrl}${location.pathname}`;
    document.title = config.title;

    ensureMetaTag("description", config.description);
    ensureMetaTag("keywords", config.keywords);
    ensureMetaTag("robots", "index,follow,max-image-preview:large");

    ensureMetaTag("og:type", "website", "property");
    ensureMetaTag("og:title", config.title, "property");
    ensureMetaTag("og:description", config.description, "property");
    ensureMetaTag("og:url", canonical, "property");
    ensureMetaTag("og:image", `${baseUrl}${COMPANY.logoPath}`, "property");

    ensureMetaTag("twitter:card", "summary_large_image");
    ensureMetaTag("twitter:title", config.title);
    ensureMetaTag("twitter:description", config.description);
    ensureMetaTag("twitter:image", `${baseUrl}${COMPANY.logoPath}`);

    ensureCanonicalLink(canonical);
    setStructuredData(location.pathname);
  }, [location.pathname]);
};

export const SeoManager = () => {
  useSeo();
  return null;
};
