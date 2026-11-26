import "./globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: lang === "ar" ? "قانوني - مكتب محاماة واستشارات قانونية في مصر" : "Legal - Law Firm & Legal Consultancy in Egypt",
    template: "%s | Legal",
  },
  description:
    "مكتب محاماة واستشارات قانونية متميز في مصر، نقدم خدمات قانونية شاملة في مختلف فروع القانون تشمل القانون الجنائي، المدني، الأحوال الشخصية، الشركات، العقارات والعمل. احجز استشارة مجانية اليوم.",
  keywords: [
    "محامي في القاهرة",
    "مكتب محاماة في مصر",
    "محامي جنائي",
    "محامي مدني",
    "محامي أحوال شخصية",
    "استشارات قانونية",
    "محامي شركات",
    "محامي عقارات",
    "قانون العمل",
    "قضايا قانونية",
  ],
  authors: [
    {
      name: "Legal Firm Egypt",
    },
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "standard",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: {
      default: lang === "ar" ? "قانوني - مكتب محاماة واستشارات قانونية" : "Legal - Law Firm & Legal Consultancy",
    },
    description:
      "مكتب محاماة واستشارات قانونية متميز في مصر. نقدم خدمات قانونية احترافية في جميع المجالات. احجز استشارة مجانية.",
    images: [
      {
        url: "https://lawfirm-egypt.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: lang === "ar" ? "قانوني - مكتب محاماة" : "Legal - Law Firm",
      },
    ],
    siteName: "Legal",
  },
  twitter: {
    card: "summary_large_image",
    title: {
      default: lang === "ar" ? "قانوني - مكتب محاماة واستشارات قانونية" : "Legal - Law Firm & Legal Consultancy",
    },
    description:
      "مكتب محاماة واستشارات قانونية متميز في مصر. نقدم خدمات قانونية احترافية في جميع المجالات. احجز استشارة مجانية.",
    images: ["https://lawfirm-egypt.com/og-image.jpg"],
    creator: "@LegalFirmEgypt",
  },
};

export const dynamic = "force-static";
export const revalidate = 3600;

// Language switch in metadata
const lang = "ar"; // This would typically come from a context or locale provider

// Language-specific routes metadata
const getMetadataForLanguage = (lang: "ar" | "en"): Metadata => ({
  title: {
    default:
      lang === "ar"
        ? "قانوني - مكتب محاماة واستشارات قانونية في مصر"
        : "Legal - Law Firm & Legal Consultancy in Egypt",
    template: "%s | Legal",
  },
  description:
    lang === "ar"
      ? "مكتب محاماة واستشارات قانونية متميز في مصر، نقدم خدمات قانونية شاملة في مختلف فروع القانون تشمل القانون الجنائي، المدني، الأحوال الشخصية، الشركات، العقارات والعمل."
      : "A distinguished law firm in Egypt providing comprehensive legal services across various practice areas including criminal law, civil law, family law, corporate law, real estate, and labor law.",
  keywords: lang === "ar"
    ? [
        "محامي في القاهرة",
        "مكتب محاماة في مصر",
        "محامي جنائي",
        "محامي مدني",
        "محامي أحوال شخصية",
        "استشارات قانونية",
        "محامي شركات",
        "محامي عقارات",
        "قانون العمل",
        "قضايا قانونية",
      ]
    : [
        "lawyer in Cairo",
        "law firm in Egypt",
        "criminal lawyer",
        "civil lawyer",
        "family lawyer",
        "legal consultations",
        "corporate lawyer",
        "real estate lawyer",
        "labor law",
        "legal cases",
      ],
  authors: [
    {
      name: "Legal Firm Egypt",
    },
  ],
  openGraph: {
    title: {
      default:
        lang === "ar"
          ? "قانوني - مكتب محاماة واستشارات قانونية"
          : "Legal - Law Firm & Legal Consultancy",
    },
    description:
      lang === "ar"
        ? "مكتب محاماة واستشارات قانونية متميز في مصر. نقدم خدمات قانونية احترافية في جميع المجالات. احجز استشارة مجانية."
        : "A distinguished law firm in Egypt providing comprehensive legal services across various practice areas. Book a free consultation.",
    images: [
      {
        url: "https://lawfirm-egypt.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: lang === "ar" ? "قانوني - مكتب محاماة" : "Legal - Law Firm",
      },
    ],
    siteName: "Legal",
  },
  twitter: {
    card: "summary_large_image",
    title: {
      default:
        lang === "ar"
          ? "قانوني - مكتب محاماة واستشارات قانونية"
          : "Legal - Law Firm & Legal Consultancy",
    },
    description:
      lang === "ar"
        ? "مكتب محاماة واستشارات قانونية متميز في مصر. نقدم خدمات قانونية احترافية في جميع المجالات. احجز استشارة مجانية."
        : "A distinguished law firm in Egypt providing comprehensive legal services across various practice areas. Book a free consultation.",
    images: ["https://lawfirm-egypt.com/og-image.jpg"],
    creator: "@LegalFirmEgypt",
  },
  robots: lang === "ar" ? { index: true, follow: true } : { index: true, follow: true },
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" defaultLang="ar">
      <body>{children}</body>
    </html>
  );
}