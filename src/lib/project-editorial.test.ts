import { expect, test } from "bun:test";
import type { Project } from "./project-data";
import { projectEditorial } from "./project-editorial";

const newProject: Project = {
  name: "novo-app",
  slug: "novo-app",
  description: "Descrição do GitHub.",
  repository: "https://github.com/raphaeleliass/novo-app",
  website: null,
  language: "Go",
  readme: null,
};

test("a new pin falls back to its own GitHub content without inventing a decision", () => {
  expect(projectEditorial(newProject)).toEqual({
    name: "novo-app",
    summary: "Descrição do GitHub.",
    status: "Código aberto",
    technologies: ["Go"],
    decision: null,
  });
  expect(
    projectEditorial({ ...newProject, language: null }).technologies,
  ).toEqual([]);
});

test("status reflects whether an app can be opened, unless an editorial status overrides it", () => {
  const website = "https://example.com/";
  expect(projectEditorial({ ...newProject, website }).status).toBe("No ar");
  expect(
    projectEditorial({
      ...newProject,
      website,
      repository: "https://github.com/raphaeleliass/fiscal-de-bolso",
    }).status,
  ).toBe("Em desenvolvimento");
});
