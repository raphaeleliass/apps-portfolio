"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// The header's midline, where it decides which band it sits on.
const headerMidlinePx = 32;

// The header takes the ground of the band beneath it. Before this runs, CSS blends it by difference.
export function SiteHeader({ ownerName }: { ownerName: string }) {
  const initials = ownerName
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join("");
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: A new route brings new bands to measure.
  useEffect(() => {
    let frameRequest = 0;

    function updateGround() {
      frameRequest = 0;
      for (const band of document.querySelectorAll<HTMLElement>(".band")) {
        const bandBounds = band.getBoundingClientRect();
        if (
          bandBounds.top <= headerMidlinePx &&
          bandBounds.bottom > headerMidlinePx
        ) {
          headerRef.current?.setAttribute(
            "data-ground",
            band.classList.contains("band-ink") ? "ink" : "paper",
          );
          return;
        }
      }
    }

    function handleViewportChange() {
      if (!frameRequest) frameRequest = requestAnimationFrame(updateGround);
    }

    updateGround();
    window.addEventListener("scroll", handleViewportChange, { passive: true });
    window.addEventListener("resize", handleViewportChange);
    return () => {
      window.removeEventListener("scroll", handleViewportChange);
      window.removeEventListener("resize", handleViewportChange);
      cancelAnimationFrame(frameRequest);
    };
  }, [pathname]);

  return (
    <header className="site-header" ref={headerRef}>
      <Link className="wordmark" href="/" aria-label={`${ownerName}, início`}>
        <span className="wordmark-name">{ownerName}</span>
        <span className="wordmark-initials">{initials}</span>
      </Link>
      <nav aria-label="Navegação principal">
        <Link href="/#projetos">Projetos</Link>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  );
}
