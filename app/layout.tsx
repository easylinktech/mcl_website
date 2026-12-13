import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./extra.css";
import { Header, Footer } from "@/components/LayoutParts";
import { ScrollAnimations } from "@/components/ScrollAnimations";

export const metadata: Metadata = { title: { default: "Metal Crowns Limited | Packaging that protects possibility", template: "%s | Metal Crowns Limited" }, description: "East Africa's leading manufacturer of metal crown caps and plastic closures for the beverage industry. Manufacturing quality packaging since 1978." };
export const viewport: Viewport = { themeColor: "#1c4587" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header />{children}<ScrollAnimations /><Footer /></body></html>; }
