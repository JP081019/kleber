import type { Metadata } from "next";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import WebAnalytics from "../components/WebAnalytics";
import AnalyticsConsent from "../components/AnalyticsConsent";
import "@fontsource/cal-sans/latin-400.css";
import "@fontsource/andika/latin-400.css";
import "@fontsource/marck-script/latin-400.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata(
    "/",
    "Kleber Moreira | Psicanalista — Terapia Online para Adultos",
    "Conheça o atendimento psicanalítico online para adultos com Kleber Moreira. Saiba como funcionam as sessões e agende uma conversa inicial.",
  ),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}<WebAnalytics /><AnalyticsConsent /></body></html>;
}
