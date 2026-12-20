import type { Project } from "@/lib/project-data";

const maximumDecisions = 3;

export function ProjectFacts({
  project,
  includesDecisions = false,
}: {
  project: Project;
  includesDecisions?: boolean;
}) {
  const { languages, topics } = project;
  const decisions = includesDecisions
    ? project.decisions.slice(0, maximumDecisions)
    : [];
  if (languages.length + topics.length + decisions.length === 0) return null;
  return (
    <dl className="project-facts">
      {languages.length > 0 && (
        <div>
          <dt className="row-meta">Linguagens</dt>
          <dd>{languages.join(", ")}</dd>
        </div>
      )}
      {topics.length > 0 && (
        <div>
          <dt className="row-meta">Tópicos</dt>
          <dd>{topics.join(", ")}</dd>
        </div>
      )}
      {decisions.length > 0 && (
        <div>
          <dt className="row-meta">Decisões</dt>
          {decisions.map((decision) => (
            <dd key={decision}>{decision}</dd>
          ))}
        </div>
      )}
    </dl>
  );
}
