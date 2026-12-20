import { ArrowUp } from "lucide-react";
import { MotionArrow } from "./motion-arrow";

const contactEmail = "raphaeleliass@outlook.com";

const contactPaths = [
  {
    label: "Contratar para o time",
    detail: "Currículo no LinkedIn",
    href: "https://linkedin.com/in/raphaeleliass",
  },
  {
    label: "Trajetória e artigos",
    detail: "raphaelelias.dev",
    href: "https://raphaelelias.dev",
  },
  {
    label: "Código no GitHub",
    detail: "raphaeleliass",
    href: "https://github.com/raphaeleliass",
  },
];

// Sits inside an ink band: the page always closes on ink.
export function Contact() {
  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" data-reveal>
        Vamos conversar?
      </h2>
      <p data-reveal>
        <a className="contact-email" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
      </p>
      <ul className="link-rows">
        {contactPaths.map((path) => (
          <li key={path.href} data-reveal>
            <a href={path.href} target="_blank" rel="noopener noreferrer">
              <span className="row-title">{path.label}</span>
              <span className="row-meta">{path.detail}</span>
              <MotionArrow />
              <span className="sr-only"> (nova aba)</span>
            </a>
          </li>
        ))}
      </ul>
      <footer className="site-footer">
        <span>Raphael Elias</span>
        <a href="#conteudo">
          Voltar ao início <ArrowUp size={14} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
