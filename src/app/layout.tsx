import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque, Onest } from "next/font/google";
import { connection } from "next/server";
import { SiteHeader } from "@/components/site-header";
import { getCatalog } from "@/lib/github";
import {
  ownerName,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
} from "@/lib/site-metadata";
import "./tailwind.css";
import "./globals.css";
// Three sans voices: display for titles, text for reading, a narrow label face for metadata.
const displayFont = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});
const textFont = Onest({ variable: "--font-text", subsets: ["latin"] });
const labelFont = Archivo({
  variable: "--font-label",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: { default: siteTitle, template: "%s | Raphael Elias" },
  description: siteDescription,
  authors: [{ name: "Raphael Elias", url: "https://raphaelelias.dev" }],
  creator: "Raphael Elias",
  publisher: "Raphael Elias",
  category: "technology",
  referrer: "strict-origin-when-cross-origin",
  robots: {
    googleBot: {
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const { profile } = await getCatalog();
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${textFont.variable} ${labelFont.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Static JSON-LD with escaped HTML delimiters.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  "@id": "https://raphaelelias.dev/#person",
                  name: "Raphael Elias",
                  url: "https://raphaelelias.dev",
                  sameAs: ["https://github.com/raphaeleliass"],
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: siteName,
                  description: siteDescription,
                  inLanguage: "pt-BR",
                  publisher: { "@id": "https://raphaelelias.dev/#person" },
                },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <SiteHeader ownerName={profile?.name ?? ownerName} />
        {children}
      </body>
    </html>
  );
}
