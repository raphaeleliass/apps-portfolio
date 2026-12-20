import { type Project, projectDisplayName } from "./project-data";

const maximumDescriptionLength = 160;

function shorten(text: string): string {
  if (text.length <= maximumDescriptionLength) return text;
  const cut = text.slice(0, maximumDescriptionLength);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "")}…`;
}

/** Search and sharing text, taken from the repository's own name and description. */
export function projectSeo(project: Project) {
  const title = projectDisplayName(project);
  return {
    title,
    description: shorten(
      project.description.trim() ||
        `Conheça ${title}, projeto de software de Raphael Elias. Consulte o código e a documentação no GitHub.`,
    ),
  };
}
