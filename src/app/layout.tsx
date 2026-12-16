import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import "./globals.css";
import { ProfileProvider } from "@/features/profile/ui/ProfileProvider";
import { PrimaryNavigation } from "./PrimaryNavigation";
import { LegalFooterLinks } from "./LegalFooterLinks";

export const metadata: Metadata = {
  title: "Chispitas · Repaso bilingüe para Primaria",
  description: "Una plataforma alegre para descubrir, aprender y jugar.",
};

const assetBasePath = process.env.GITHUB_ACTIONS === "true" ? "/repaso-bilingue" : "";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body style={{ "--home-background": `url("${assetBasePath}/images/homepage/enchanted-valley-tall.webp")` } as CSSProperties}>
        <ProfileProvider>
          <a className="skip-link" href="#main">Saltar al contenido</a>
          <header className="chispitas-header">
            <div className="chispitas-header-inner">
              <Link href="/" className="chispitas-brand">
                <Image className="chispitas-mark" src={`${assetBasePath}/images/homepage/nav-shop.webp`} alt="" width={96} height={96} priority unoptimized />
                <span className="chispitas-brand-copy">
                  <span className="chispitas-wordmark">Chispitas</span>
                  <span className="chispitas-tagline">Repaso bilingüe para Primaria</span>
                  <span className="chispitas-description">Juegos para practicar el vocabulario de English, Natural Science y Social Science.</span>
                </span>
              </Link>
              <PrimaryNavigation assetBasePath={assetBasePath} />
            </div>
          </header>
          <main id="main" tabIndex={-1} className="chispitas-main">
            {children}
          </main>
          <footer className="chispitas-footer">
            <LegalFooterLinks basePath={assetBasePath} />
            Un pequeño paso, una gran aventura.
            <span className="icon-credit"> Iconos de vocabulario: <a href="https://openmoji.org/">OpenMoji</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></span>
          </footer>
        </ProfileProvider>
      </body>
    </html>
  );
}
