import type { Catalog } from "@/lib/github";
import { ExternalLink } from "./external-link";

const githubProfile = "https://github.com/raphaeleliass";

const emptyCatalogMessages = {
  unconfigured: {
    title: "O catálogo está sendo preparado.",
    text: "Em breve, os projetos selecionados estarão por aqui.",
  },
  unavailable: {
    title: "Não foi possível carregar os projetos.",
    text: "Tente atualizar a página ou acesse o GitHub.",
  },
  empty: {
    title: "Nenhum projeto público fixado no momento.",
    text: "Os demais repositórios continuam no GitHub.",
  },
};

export function CatalogNotice({ projects, status }: Catalog) {
  if (projects.length > 0)
    return status === "stale" ? (
      <p className="section-text">
        Exibindo a última seleção disponível. A atualização será tentada
        novamente na próxima visita.
      </p>
    ) : null;

  const message =
    emptyCatalogMessages[
      status === "unconfigured" || status === "unavailable" ? status : "empty"
    ];
  return (
    <div className="notice">
      <h3>{message.title}</h3>
      <p>{message.text}</p>
      <div className="actions">
        <ExternalLink className="button" href={githubProfile}>
          Explorar no GitHub
        </ExternalLink>
      </div>
    </div>
  );
}
