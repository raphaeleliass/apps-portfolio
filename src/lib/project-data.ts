import { readDecisions } from "./readme-structure";

export type ProfileLink = { label: string; detail: string; url: string };
export type Profile = { name: string; url: string; links: ProfileLink[] };
export type Catalog = {
  profile: Profile | null;
  projects: Project[];
  status: "ready" | "stale" | "unconfigured" | "unavailable";
};

export type Project = {
  name: string;
  slug: string;
  description: string;
  repository: string;
  website: string | null;
  language: string | null;
  languages: string[];
  topics: string[];
  decisions: string[];
  isArchived: boolean;
  readme: string | null;
};

export function safeWebsite(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) &&
      !url.username &&
      !url.password
      ? url.href
      : null;
  } catch {
    return null;
  }
}

// A language below this share is usually tooling, not what the app is written in.
const minimumLanguageShare = 0.05;

function parseLanguages(value: unknown): string[] {
  const languages = value as {
    totalSize?: number;
    edges?: { size: number; node: { name: string } }[];
  } | null;
  const { totalSize, edges } = languages ?? {};
  if (!totalSize || !edges) return [];
  return edges
    .filter((edge) => edge.size / totalSize >= minimumLanguageShare)
    .map((edge) => edge.node.name);
}

function parseTopics(value: unknown): string[] {
  const topics = value as { nodes?: { topic: { name: string } }[] } | null;
  return (topics?.nodes ?? []).map(({ topic }) =>
    topic.name.replaceAll("-", " "),
  );
}

const providerLabels: Record<string, string> = { LINKEDIN: "LinkedIn" };

function providerLabel(provider: string): string {
  return (
    providerLabels[provider] ??
    provider.charAt(0) + provider.slice(1).toLowerCase()
  );
}

export function parseProfile(payload: unknown): Profile | null {
  const user = (
    payload as {
      data?: {
        user?: {
          name?: string | null;
          login?: string;
          url?: string;
          websiteUrl?: string | null;
          socialAccounts?: {
            nodes?: { provider: string; displayName: string; url: string }[];
          };
        };
      };
    }
  )?.data?.user;
  const url = safeWebsite(user?.url);
  if (!user?.login || !url) return null;

  const links: ProfileLink[] = [];
  for (const account of user.socialAccounts?.nodes ?? []) {
    const accountUrl = safeWebsite(account.url);
    if (accountUrl)
      links.push({
        label: providerLabel(account.provider),
        detail: account.displayName,
        url: accountUrl,
      });
  }
  // GitHub accepts a website without its protocol.
  const website = user.websiteUrl
    ? (safeWebsite(user.websiteUrl) ??
      safeWebsite(`https://${user.websiteUrl}`))
    : null;
  if (website)
    links.push({
      label: "Site",
      detail: new URL(website).hostname,
      url: website,
    });
  links.push({ label: "GitHub", detail: user.login, url });
  return { name: user.name || user.login, url, links };
}

const lowercaseWords = new Set(["de", "da", "do", "das", "dos", "e"]);

/** "fiscal-de-bolso" -> "Fiscal de Bolso" */
export function projectDisplayName(project: Pick<Project, "name">): string {
  return project.name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word, index) =>
      index > 0 && lowercaseWords.has(word)
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");
}

export function projectStatus(
  project: Pick<Project, "isArchived" | "website">,
): string {
  if (project.isArchived) return "Arquivado";
  return project.website ? "No ar" : "Código aberto";
}

export function projectAnchor(project: Pick<Project, "slug">): string {
  return `app-${project.slug}`;
}

export function parseProjects(payload: unknown): Project[] {
  if (!payload || typeof payload !== "object")
    throw new Error("Invalid GitHub response");
  const result = payload as {
    errors?: unknown;
    data?: { user?: { pinnedItems?: { nodes?: unknown[] } } };
  };
  const nodes = result.data?.user?.pinnedItems?.nodes;
  if (result.errors || !Array.isArray(nodes))
    throw new Error("Invalid GitHub response");
  return nodes.flatMap((node) => {
    if (!node || typeof node !== "object") return [];
    const repo = node as Record<string, unknown>;
    if (repo.isPrivate !== false) return [];
    if (typeof repo.name !== "string" || !/^[a-zA-Z0-9_.-]+$/.test(repo.name))
      throw new Error("Invalid repository name");
    const repository = safeWebsite(repo.url);
    if (!repository || new URL(repository).hostname !== "github.com")
      throw new Error("Invalid repository URL");
    const language = repo.primaryLanguage as { name?: unknown } | null;
    const readme = repo.readme as { text?: unknown } | null;
    return [
      {
        name: repo.name,
        slug: repo.name,
        description:
          typeof repo.description === "string"
            ? repo.description
            : "Conheça o projeto no GitHub.",
        repository,
        website: safeWebsite(repo.homepageUrl),
        language: typeof language?.name === "string" ? language.name : null,
        languages: parseLanguages(repo.languages),
        topics: parseTopics(repo.repositoryTopics),
        decisions:
          typeof readme?.text === "string" ? readDecisions(readme.text) : [],
        isArchived: repo.isArchived === true,
        readme: typeof readme?.text === "string" ? readme.text : null,
      },
    ];
  });
}
