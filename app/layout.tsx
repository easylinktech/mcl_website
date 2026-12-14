import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/LayoutParts";
import { Preloader } from "@/components/Preloader";
import { EnquiryDrawer } from "@/components/EnquiryDrawer";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Metal Crowns Limited | Beverage crown caps and plastic closures", template: "%s | Metal Crowns Limited" },
  description: "Explore Metal Crowns' crown caps, plastic closure formats, manufacturing capabilities and quality approach for beverage bottling.",
  openGraph: { type: "website", siteName: "Metal Crowns Limited", images: [{ url: "/images/crown-caps.jpg", width: 1770, height: 934, alt: "A selection of beverage crown caps" }] },
};
export const viewport: Viewport = { themeColor: "#1C4486" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a href="#main-content" className="skip-link">Skip to content</a><Preloader /><Header />{children}<Footer /><EnquiryDrawer /></body></html>;
}
