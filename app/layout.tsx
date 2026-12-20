import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/geist";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "Provident Dental Equipments | Dental Chairs, Clinic Setup & Service in India",
  description:
    "Provident Dental Equipments, Alappuzha — dental chairs, autoclaves, X-ray & imaging, handpieces, complete dental clinic setup, installation, training and AMC service for clinics across India, based in Alappuzha, Kerala.",
  keywords: ["dental equipment Kerala", "dental chair Alappuzha", "dental clinic setup Kerala", "dental clinic setup India", "dental equipment supplier India", "autoclave", "dental X-ray"],
  openGraph: {
    title: "Provident Dental Equipments — Provident for future",
    description: "Dental equipment, clinic setup, training and service support for clinics across India.",
    ...(siteUrl ? {images: ["/img/clinic-after.webp"]} : {}),
    type: "website",
  },
  icons: { icon: "/img/favicon.png" },
};

export const viewport: Viewport = { themeColor: "#146f60" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
