"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

const PUBLIC_PATHS = new Set(["/", "/politica-de-privacidade", "/termos-de-uso"]);

function minimizeUrl(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const url = new URL(event.url);
    if (!PUBLIC_PATHS.has(url.pathname)) return null;
    url.search = "";
    url.hash = "";
    url.username = "";
    url.password = "";
    return { ...event, url: url.toString() };
  } catch {
    return null;
  }
}

export default function WebAnalytics() {
  return <Analytics beforeSend={minimizeUrl} />;
}
