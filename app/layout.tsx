import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/geist";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, OG_IMAGE, businessLd, websiteLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Dental Equipment & Products Supplier in Kerala | Provident",
    template: "%s",
  },
  description:
    "Dental chairs, X-ray & RVG, autoclaves, handpieces and spare parts, plus complete clinic setup, installation and AMC service. Provident, Alappuzha, Kerala.",
  applicationName: "Provident Dental Equipments",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Provident Dental Equipments",
    url: "/",
    title: "Provident Dental Equipments | Dental equipment & clinic setup in Kerala",
    description: "Dental equipment, complete clinic setup, installation, training and service support from Alappuzha, Kerala.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Provident Dental Equipments, Alappuzha, Kerala" }],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false, address: false, email: false },
  icons: { icon: "/img/favicon.png", apple: "/img/favicon.png" },
};

export const viewport: Viewport = { themeColor: "#146f60" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <JsonLd data={[businessLd, websiteLd]} />
        {children}
      </body>
    </html>
  );
}
