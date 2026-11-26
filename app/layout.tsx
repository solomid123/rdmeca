import type { Metadata } from "next";
import {headers} from 'next/headers';
import {getSiteOrigin} from '../lib/site-origin';
import SitePreloader from './site-preloader';
import "./globals.css";

export function generateMetadata(): Metadata {return {
  title: {default: "R&D MECA — Ingénierie & maintenance industrielle", template: "%s — R&D MECA"},
  description: "R&D MECA au Maroc : conception mécanique, calcul, industrialisation et maintenance industrielle.",
  metadataBase: new URL(getSiteOrigin()),
  icons: {
    icon: {url:"/assets/rdmeca-favicon-2026.svg",type:"image/svg+xml"},
    shortcut: "/assets/rdmeca-favicon-2026.svg",
  },
};}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const lang=(await headers()).get('x-rdmeca-lang')==='en'?'en':'fr';
  return (
    <html lang={lang}>
      <head>
        <link rel="preload" href="/assets/rdmeca-loading.gif" as="image" fetchPriority="high" />
        <link rel="preload" href="/assets/fonts/neue-einstellung-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/assets/fonts/neue-einstellung-extrabold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <SitePreloader lang={lang}/>
        <div id="site-content" className="site-content">{children}</div>
        <noscript><style>{'.site-preloader{display:none!important}.site-content{visibility:visible!important}html,body{overflow:auto!important}'}</style></noscript>
      </body>
    </html>
  );
}
