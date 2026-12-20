import Link from "next/link";
import { Contact } from "./contact";

export function MessagePage({ title, text }: { title: string; text: string }) {
  return (
    <main id="conteudo">
      <section className="band project-intro">
        <h1>{title}</h1>
        <p className="section-text">{text}</p>
        <div className="actions">
          <Link className="button button-solid" href="/#projetos">
            Voltar aos projetos
          </Link>
        </div>
      </section>
      <div className="band band-ink">
        <Contact />
      </div>
    </main>
  );
}
