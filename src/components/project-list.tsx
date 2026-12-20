"use client";

import { type MouseEvent, type ReactNode, useEffect } from "react";

function openLinkedProject() {
  // Slugs are plain ASCII, so the hash needs no decoding, which would throw on a malformed link.
  const anchor = window.location.hash.slice(1);
  const project = document.getElementById(anchor)?.closest("details");
  if (!project) return;
  project.open = true;
  project.scrollIntoView();
}

// Rows are native <details>; this only keeps the address bar in step, so an open project can be shared.
export function ProjectList({ children }: { children: ReactNode }) {
  useEffect(() => {
    openLinkedProject();
    window.addEventListener("hashchange", openLinkedProject);
    return () => window.removeEventListener("hashchange", openLinkedProject);
  }, []);

  function handleClick(event: MouseEvent<HTMLUListElement>) {
    if (!(event.target instanceof Element)) return;
    const project = event.target.closest("summary")?.closest("details");
    const anchor = project?.querySelector(".project-panel")?.id;
    if (!project || !anchor) return;
    // The click runs before the browser toggles, so `open` still holds the previous state.
    const isOpening = !project.open;
    if (isOpening) window.history.replaceState(null, "", `#${anchor}`);
    else if (window.location.hash === `#${anchor}`)
      window.history.replaceState(null, "", window.location.pathname);
  }

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: Keyboard activation of <summary> also fires click.
    <ul className="projects" onClick={handleClick}>
      {children}
    </ul>
  );
}
