import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { SAASCLAIR_ORIGIN } from "./src/features/acquisition/saasclair";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isDev = process.env.NODE_ENV !== "production";
// Annonces Google (AdSense ou Ad Manager, consentement) : origines nombreuses et variables,
// autorisées en HTTPS dans ces seuls modes (ADR-037, ADR-047).
const googleAds =
  process.env.ADS_MODE === "adsense" || process.env.ADS_MODE === "google";
const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
// Vérification anti-robot de la connexion (Cloudflare Turnstile, ADR-039), si configurée.
const turnstile = process.env.TURNSTILE_SITE_KEY
  ? " https://challenges.cloudflare.com"
  : "";

/**
 * Content-Security-Policy (docs/security.md) : ressources du site seulement, plus Supabase et la
 * mesure d'audience SaasClair (son script et ses envois, ADR-056) ;
 * formulaires vers Supabase puis Google (connexion ; le paiement Stripe est ouvert par script,
 * hors form-action) ; seul cadre permis : Turnstile (anti-robot), s'il est configuré.
 * Les scripts en ligne de Next.js imposent 'unsafe-inline' (pages générées à l'avance, sans nonce).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${SAASCLAIR_ORIGIN}${isDev ? " 'unsafe-eval'" : ""}${googleAds ? " https:" : turnstile}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${googleAds ? " https:" : ""}`,
  "font-src 'self' data:",
  `connect-src 'self' ${supabase} ${SAASCLAIR_ORIGIN}${isDev ? " ws:" : ""}${googleAds ? " https:" : ""}`,
  `frame-src ${googleAds ? "https:" : turnstile.trim() || "'none'"}`,
  "worker-src 'self' blob:",
  `form-action 'self' ${supabase} https://accounts.google.com`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

// En-têtes de sécurité (docs/architecture.md §13).
const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
];

const nextConfig: NextConfig = {
  // Serveur autonome pour l'image Docker du VPS (deploy/Dockerfile, ADR-038).
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Polices du PDF, lues à l'exécution par la route d'export (docs/architecture.md §10).
  outputFileTracingIncludes: {
    "/api/cv/[id]/export": [
      "./node_modules/@expo-google-fonts/arimo/{400Regular,700Bold}/*.ttf",
      "./node_modules/@expo-google-fonts/poppins/{400Regular,600SemiBold}/*.ttf",
      "./node_modules/@expo-google-fonts/lora/{400Regular,400Regular_Italic,700Bold}/*.ttf",
    ],
    // Base des pays (DB-IP, CC BY 4.0), lue à l'exécution par le proxy et la connexion (ADR-040).
    "/**": [
      "./node_modules/@ip-location-db/dbip-country-mmdb/dbip-country.mmdb",
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default withNextIntl(nextConfig);
