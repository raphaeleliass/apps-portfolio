import type { ReactNode } from "react";
import type { Profile } from "@/lib/project-data";
import { Contact } from "./contact";

export function MessagePage({
  title,
  text,
  action,
  profile = null,
}: {
  title: string;
  text: string;
  action: ReactNode;
  profile?: Profile | null;
}) {
  return (
    <main id="conteudo">
      <section className="band project-intro">
        <h1>{title}</h1>
        <p className="section-text">{text}</p>
        <div className="actions">{action}</div>
      </section>
      <div className="band band-ink">
        <Contact profile={profile} />
      </div>
    </main>
  );
}
