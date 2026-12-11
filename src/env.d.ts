/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_CAL_URL?: string;
  readonly PUBLIC_WHATSAPP_NUMBER?: string;
  readonly CONVEX_URL?: string;
  readonly LEADS_INGEST_SECRET?: string;
}

interface Window {
  posthog?: { capture?: (event: string, props?: Record<string, unknown>) => void };
}

declare const posthog: Window["posthog"];
