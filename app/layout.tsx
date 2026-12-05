import type { Metadata } from "next";
import { Footer, Header } from "@/components/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Gox — Go web framework starter kit", template: "%s | Gox" },
  description: "Gox is a Go starter framework with server-rendered templates, HTMX, authentication, reusable helpers and a local UI kit.",
  icons: { icon: "/gox-mark.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
