import type { ProjectEditorial } from "@/lib/project-editorial";

export function ProjectFacts({
  editorial,
  includesSummary = false,
}: {
  editorial: ProjectEditorial;
  includesSummary?: boolean;
}) {
  return (
    <dl className="project-facts">
      {includesSummary && (
        <div>
          <dt className="row-meta">O que faz</dt>
          <dd>{editorial.summary}</dd>
        </div>
      )}
      {editorial.technologies.length > 0 && (
        <div>
          <dt className="row-meta">Tecnologias</dt>
          <dd>{editorial.technologies.join(", ")}</dd>
        </div>
      )}
      {editorial.decision && (
        <div>
          <dt className="row-meta">Decisão</dt>
          <dd>{editorial.decision}</dd>
        </div>
      )}
    </dl>
  );
}
