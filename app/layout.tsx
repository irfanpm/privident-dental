import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/geist";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Provident Dental Equipments | Dental Chairs, Clinic Setup & Service in Kerala",
  description:
    "Provident Dental Equipments, Alappuzha — dental chairs, autoclaves, X-ray & imaging, handpieces, complete dental clinic setup, installation, training and AMC service across Kerala and India.",
  keywords: ["dental equipment Kerala", "dental chair Alappuzha", "dental clinic setup Kerala", "dental equipment supplier India", "autoclave", "dental X-ray"],
  openGraph: {
    title: "Provident Dental Equipments — Provident for future",
    description: "From an empty room to your first patient: equipment, installation, training and service.",
    images: ["/img/clinic-after.webp"],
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
