import { ArrowUp } from "lucide-react";
import type { Profile } from "@/lib/project-data";
import { githubProfileUrl, ownerName } from "@/lib/site-metadata";
import { MotionArrow } from "./motion-arrow";

// Sits inside an ink band: the page always closes on ink.
// Links come from the GitHub profile; GitHub itself is the way in when it cannot be read.
export function Contact({ profile }: { profile: Profile | null }) {
  const links = profile?.links ?? [
    { label: "GitHub", detail: ownerName, url: githubProfileUrl },
  ];
  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" data-reveal>
        Vamos conversar?
      </h2>
      <ul className="link-rows">
        {links.map((link) => (
          <li key={link.url} data-reveal>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              <span className="row-title">{link.label}</span>
              <span className="row-meta">{link.detail}</span>
              <MotionArrow />
              <span className="sr-only"> (nova aba)</span>
            </a>
          </li>
        ))}
      </ul>
      <footer className="site-footer">
        <span>{profile?.name ?? ownerName}</span>
        <a href="#conteudo">
          Voltar ao início <ArrowUp size={14} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
