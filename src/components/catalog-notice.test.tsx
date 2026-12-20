import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import type { Project } from "../lib/project-data";
import { CatalogNotice } from "./catalog-notice";

const project: Project = {
  name: "novo-app",
  slug: "novo-app",
  description: "Descrição.",
  repository: "https://github.com/raphaeleliass/novo-app",
  website: null,
  language: null,
  languages: [],
  topics: [],
  decisions: [],
  isArchived: false,
  readme: null,
};

test("each empty catalog state explains itself and offers GitHub", () => {
  const titles = {
    unconfigured: "O catálogo está sendo preparado.",
    unavailable: "Não foi possível carregar os projetos.",
    ready: "Nenhum projeto público fixado no momento.",
    stale: "Nenhum projeto público fixado no momento.",
  } as const;
  for (const status of [
    "unconfigured",
    "unavailable",
    "ready",
    "stale",
  ] as const) {
    const html = renderToStaticMarkup(
      <CatalogNotice projects={[]} status={status} />,
    );
    expect(html).toContain(titles[status]);
    expect(html).toContain('href="https://github.com/raphaeleliass"');
  }
});

test("a populated catalog only shows a notice when its data is outdated", () => {
  const render = (status: "ready" | "stale") =>
    renderToStaticMarkup(
      <CatalogNotice projects={[project]} status={status} />,
    );
  expect(render("ready")).toBe("");
  expect(render("stale")).toContain("última seleção disponível");
});
