import { Plus } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/lib/project-data";
import { projectAnchor, projectEditorial } from "@/lib/project-editorial";
import { ExternalLink } from "./external-link";
import { ProjectFacts } from "./project-facts";

export function ProjectRow({
  project,
  isInitiallyOpen,
}: {
  project: Project;
  isInitiallyOpen: boolean;
}) {
  const editorial = projectEditorial(project);
  return (
    <li data-reveal>
      <details open={isInitiallyOpen}>
        <summary>
          <h3 className="row-title">{editorial.name}</h3>
          <span className="row-meta">{editorial.status}</span>
          <Plus className="row-toggle" aria-hidden="true" />
        </summary>
        <div className="project-panel" id={projectAnchor(project)}>
          <ProjectFacts editorial={editorial} includesSummary />
          <div className="actions">
            {project.website && (
              <ExternalLink className="button" href={project.website}>
                Abrir app
                <span className="sr-only"> {editorial.name}</span>
              </ExternalLink>
            )}
            <ExternalLink className="button" href={project.repository}>
              Ver código
              <span className="sr-only"> de {editorial.name}</span>
            </ExternalLink>
            <Link className="button" href={`/projetos/${project.slug}`}>
              Ver detalhes
              <span className="sr-only"> de {editorial.name}</span>
            </Link>
          </div>
        </div>
      </details>
    </li>
  );
}
