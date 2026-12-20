import type { Catalog } from "@/lib/project-data";
import { githubProfileUrl } from "@/lib/site-metadata";
import { ExternalLink } from "./external-link";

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

export function CatalogNotice({
  projects,
  status,
}: Pick<Catalog, "projects" | "status">) {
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
        {status === "unavailable" && (
          <a className="button button-solid" href="/">
            Tentar novamente
          </a>
        )}
        <ExternalLink className="button" href={githubProfileUrl}>
          Explorar no GitHub
        </ExternalLink>
      </div>
    </div>
  );
}
