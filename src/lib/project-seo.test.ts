import { expect, test } from "bun:test";
import type { Project } from "./project-data";
import { projectSeo } from "./project-seo";
import {
  catalogStructuredData,
  pageMetadata,
  projectStructuredData,
} from "./site-metadata";

const project: Project = {
  name: "jornaleiro_bot",
  slug: "jornaleiro_bot",
  description: "Entrega as principais notícias do dia no Telegram.",
  repository: "https://github.com/raphaeleliass/jornaleiro_bot",
  website: null,
  language: "TypeScript",
  languages: ["TypeScript"],
  topics: [],
  decisions: [],
  isArchived: false,
  readme: null,
};

test("GitHub's name and description reach metadata, social cards and structured data", () => {
  const seo = projectSeo(project);
  expect(seo).toEqual({
    title: "Jornaleiro Bot",
    description: project.description,
  });
  const metadata = pageMetadata(
    seo.title,
    seo.description,
    `/projetos/${project.slug}`,
  );
  const title = "Jornaleiro Bot | Raphael Elias";
  expect(metadata.title).toEqual({ absolute: title });
  expect(metadata.openGraph).toMatchObject({
    title,
    description: seo.description,
  });
  expect(
    catalogStructuredData([project]).mainEntity.itemListElement[0].description,
  ).toBe(seo.description);
  expect(projectStructuredData(project)["@graph"][0]).toMatchObject({
    name: seo.title,
    description: seo.description,
  });
});

test("long descriptions end on a whole word and blank ones still describe the project", () => {
  const { description } = projectSeo({
    ...project,
    description: "palavra ".repeat(60),
  });
  expect(description.length).toBeLessThanOrEqual(161);
  expect(description).toEndWith("palavra…");
  expect(projectSeo({ ...project, description: " \n " }).description).toContain(
    "Jornaleiro Bot",
  );
});
