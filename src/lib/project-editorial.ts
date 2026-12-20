import type { Project } from "./project-data";

export interface ProjectEditorial {
  name: string;
  summary: string;
  status: string;
  technologies: string[];
  /** One documented engineering decision. Hidden on the page when absent. */
  decision: string | null;
}

type EditorialEntry = Pick<
  ProjectEditorial,
  "name" | "summary" | "technologies"
> &
  Partial<Pick<ProjectEditorial, "status" | "decision">>;

// Every statement here must be backed by the project's repository or README.
const editorialByRepository: Record<string, EditorialEntry> = {
  "https://github.com/raphaeleliass/portfolio": {
    name: "Portfólio",
    summary: "Meu site pessoal, com trajetória, projetos e artigos do blog.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    decision:
      "Se a API do blog falhar, a página continua no ar e a seção de artigos mantém o link para o blog.",
  },
  "https://github.com/raphaeleliass/jornaleiro_bot": {
    name: "Jornaleiro Bot",
    summary:
      "Entrega as principais notícias do dia em uma conversa no Telegram.",
    technologies: ["Hono", "Drizzle ORM", "Bun", "TypeScript"],
  },
  "https://github.com/raphaeleliass/rapha_codes": {
    name: "Rapha Codes",
    summary:
      "Meu blog, com editor de texto, rascunhos e um painel para gerenciar as publicações.",
    technologies: [
      "Next.js",
      "Hono",
      "PostgreSQL",
      "Drizzle ORM",
      "Turborepo",
      "TypeScript",
    ],
    decision:
      "A API gera a própria documentação OpenAPI e valida os dados com Zod.",
  },
  "https://github.com/raphaeleliass/fiscal-de-bolso": {
    name: "Fiscal de Bolso",
    summary:
      "Registra despesas por texto ou áudio em uma conversa no Telegram e reúne os gastos em um painel web. O acesso é por convite.",
    status: "Em desenvolvimento",
    technologies: [
      "React",
      "Hono",
      "PostgreSQL",
      "Drizzle ORM",
      "Google Gemini",
      "TypeScript",
    ],
    decision:
      "A confirmação de uma despesa é idempotente: se o Telegram reenviar a interação, o lançamento não se repete.",
  },
};

export function projectEditorial(project: Project): ProjectEditorial {
  const entry = editorialByRepository[project.repository];
  return {
    name: entry?.name ?? project.name,
    summary: entry?.summary ?? project.description,
    status: entry?.status ?? (project.website ? "No ar" : "Código aberto"),
    technologies:
      entry?.technologies ?? (project.language ? [project.language] : []),
    decision: entry?.decision ?? null,
  };
}

export function projectAnchor(project: Project): string {
  return `app-${project.slug}`;
}
