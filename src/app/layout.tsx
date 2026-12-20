import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque, Onest } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import {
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
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
