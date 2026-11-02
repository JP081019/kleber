import type { Metadata } from "next";
import WebAnalytics from "../components/WebAnalytics";
import AnalyticsConsent from "../components/AnalyticsConsent";
import "@fontsource/cal-sans/latin-400.css";
import "@fontsource/andika/latin-400.css";
import "@fontsource/marck-script/latin-400.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kleber Moreira | Psicanalista — Terapia Online para Adultos",
  description: "Terapia de base psicanalítica para adultos com Kleber Moreira. Atendimento 100% on-line, com escuta, presença e atenção à singularidade de cada história.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}<WebAnalytics /><AnalyticsConsent /></body></html>;
}
