import { Plus } from "lucide-react";
import Link from "next/link";
import {
  type Project,
  projectAnchor,
  projectDisplayName,
  projectStatus,
} from "@/lib/project-data";
import { ExternalLink } from "./external-link";
import { ProjectFacts } from "./project-facts";

export function ProjectRow({
  project,
  isInitiallyOpen,
}: {
  project: Project;
  isInitiallyOpen: boolean;
}) {
  const name = projectDisplayName(project);
  return (
    <li data-reveal>
      <details open={isInitiallyOpen}>
        <summary>
          <h3 className="row-title">{name}</h3>
          <span className="row-meta">{projectStatus(project)}</span>
          <Plus className="row-toggle" aria-hidden="true" />
          <span className="row-description">{project.description}</span>
        </summary>
        <div className="project-panel" id={projectAnchor(project)}>
          <ProjectFacts project={project} includesDecisions />
          <div className="actions">
            {project.website && (
              <ExternalLink className="button" href={project.website}>
                Abrir app
                <span className="sr-only"> {name}</span>
              </ExternalLink>
            )}
            <ExternalLink className="button" href={project.repository}>
              Ver código
              <span className="sr-only"> de {name}</span>
            </ExternalLink>
            <Link className="button" href={`/projetos/${project.slug}`}>
              Ver detalhes
              <span className="sr-only"> de {name}</span>
            </Link>
          </div>
        </div>
      </details>
    </li>
  );
}
