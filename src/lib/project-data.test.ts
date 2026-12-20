import { describe, expect, test } from "bun:test";
import {
  parseProfile,
  parseProjects,
  projectDisplayName,
  projectStatus,
  safeWebsite,
} from "./project-data";

const publicRepo = {
  name: "project",
  description: "Example",
  url: "https://github.com/user/project",
  homepageUrl: "https://example.com",
  isPrivate: false,
  primaryLanguage: { name: "TypeScript" },
  readme: { text: "# Project" },
};
function response(nodes: unknown[]) {
  return { data: { user: { pinnedItems: { nodes } } } };
}
describe("GitHub trust boundary", () => {
  test("keeps order and excludes private repositories", () => {
    expect(
      parseProjects(
        response([
          publicRepo,
          { ...publicRepo, name: "secret", isPrivate: true },
          { ...publicRepo, name: "second" },
        ]),
      ).map((item) => item.slug),
    ).toEqual(["project", "second"]);
  });
  test("rejects script URLs, credentials and malformed URLs", () => {
    for (const value of [
      "javascript:alert(1)",
      "data:text/html,x",
      "https://user:pass@example.com",
      "garbage",
      null,
    ])
      expect(safeWebsite(value)).toBeNull();
  });
  test("handles missing optional data", () => {
    const [project] = parseProjects(
      response([
        {
          ...publicRepo,
          homepageUrl: "",
          description: null,
          primaryLanguage: null,
          readme: null,
        },
      ]),
    );
    expect(project.website).toBeNull();
    expect(project.readme).toBeNull();
    expect(project.language).toBeNull();
  });
  test("rejects API failures and invalid repository data", () => {
    for (const value of [
      { errors: [{ message: "Denied" }] },
      response([{ ...publicRepo, name: "../secret" }]),
      response([{ ...publicRepo, url: "https://evil.example/repo" }]),
    ])
      expect(() => parseProjects(value)).toThrow();
  });
  test("does not publish arbitrary response fields", () => {
    expect(
      parseProjects(response([{ ...publicRepo, token: "secret" }]))[0],
    ).not.toHaveProperty("token");
  });
});

describe("content derived from GitHub", () => {
  test("reads main languages, topics, decisions and the archived flag", () => {
    const [project] = parseProjects(
      response([
        {
          ...publicRepo,
          isArchived: true,
          languages: {
            totalSize: 100,
            edges: [
              { size: 97, node: { name: "TypeScript" } },
              { size: 3, node: { name: "CSS" } },
            ],
          },
          repositoryTopics: { nodes: [{ topic: { name: "drizzle-orm" } }] },
          readme: { text: "# App\n\n## Decisões técnicas\n\n- Centavos." },
        },
      ]),
    );
    expect(project).toMatchObject({
      languages: ["TypeScript"],
      topics: ["drizzle orm"],
      decisions: ["Centavos."],
      isArchived: true,
    });
  });
  test("turns repository names into titles", () => {
    expect(projectDisplayName({ name: "fiscal-de-bolso" })).toBe(
      "Fiscal de Bolso",
    );
    expect(projectDisplayName({ name: "jornaleiro_bot" })).toBe(
      "Jornaleiro Bot",
    );
  });
  test("status follows the repository", () => {
    const website = "https://example.com/";
    expect(projectStatus({ isArchived: true, website })).toBe("Arquivado");
    expect(projectStatus({ isArchived: false, website })).toBe("No ar");
    expect(projectStatus({ isArchived: false, website: null })).toBe(
      "Código aberto",
    );
  });
  test("contact links come from the profile and unsafe ones are dropped", () => {
    const user = {
      name: "Raphael Elias",
      login: "raphaeleliass",
      url: "https://github.com/raphaeleliass",
      websiteUrl: "raphaelelias.dev",
      socialAccounts: {
        nodes: [
          {
            provider: "LINKEDIN",
            displayName: "in/raphaeleliass",
            url: "https://linkedin.com/in/raphaeleliass",
          },
          { provider: "GENERIC", displayName: "x", url: "javascript:alert(1)" },
        ],
      },
    };
    expect(parseProfile({ data: { user } })?.links).toEqual([
      {
        label: "LinkedIn",
        detail: "in/raphaeleliass",
        url: "https://linkedin.com/in/raphaeleliass",
      },
      {
        label: "Site",
        detail: "raphaelelias.dev",
        url: "https://raphaelelias.dev/",
      },
      { label: "GitHub", detail: "raphaeleliass", url: user.url },
    ]);
    expect(parseProfile({ data: { user: null } })).toBeNull();
  });
});
