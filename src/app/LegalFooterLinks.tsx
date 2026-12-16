"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const visiblePaths = new Set(["/", "/contact", "/about", "/aviso-legal", "/privacy", "/cookies"]);

export function LegalFooterLinks({ basePath }: { basePath: string }) {
  const pathname = usePathname();
  const localPath = basePath && pathname.startsWith(basePath) ? pathname.slice(basePath.length) || "/" : pathname;
  if (!visiblePaths.has(localPath.replace(/\/$/, "") || "/")) return null;

  return (
    <nav className="legal-footer-links" aria-label="Información legal">
      <Link href="/aviso-legal">Aviso legal</Link>
      <Link href="/privacy">Privacidad</Link>
      <Link href="/cookies">Cookies y almacenamiento</Link>
    </nav>
  );
}
