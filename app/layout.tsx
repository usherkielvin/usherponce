import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";
import { restoreThemeScript } from "@/lib/theme";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.shortName}` },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    siteName: site.name,
    type: "website",
    images: [{ url: site.portrait, alt: `Portrait of ${site.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    images: [site.portrait],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restoreThemeScript }} />
      </head>
      <body>
        <SiteHeader />
        <div className="site-content">
          {children}
          <footer className="shell site-footer">
            <p>© {site.year} {site.shortName}</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
