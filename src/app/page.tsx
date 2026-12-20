import { connection } from "next/server";
import { CatalogNotice } from "@/components/catalog-notice";
import { Contact } from "@/components/contact";
import { ExternalLink } from "@/components/external-link";
import { ProjectList } from "@/components/project-list";
import { ProjectRow } from "@/components/project-row";
import { ScrollReveal } from "@/components/scroll-reveal";
import { StructuredData } from "@/components/structured-data";
import { getCatalog } from "@/lib/github";
import {
  catalogStructuredData,
  githubProfileUrl,
  ownerName,
  pageMetadata,
  siteDescription,
  siteTitle,
} from "@/lib/site-metadata";

export const metadata = pageMetadata(siteTitle, siteDescription, "/");

export default async function Home() {
  await connection();
  const { profile, projects, status } = await getCatalog();
  // Open a row that shows how a project was built; fall back to the first one.
  const initiallyOpenIndex = Math.max(
    projects.findIndex((project) => project.decisions.length > 0),
    0,
  );
  const profileSite = profile?.links.find((link) => link.label === "Site");
  const hasCatalog = status === "ready" || status === "stale";
  return (
    <main id="conteudo">
      {hasCatalog && <StructuredData data={catalogStructuredData(projects)} />}
      <section className="band hero" aria-labelledby="page-title">
        <h1 id="page-title">
          <span className="title-line">
            <span>Apps</span>
          </span>
        </h1>
        <div className="hero-summary">
          <p>
            Aplicativos desenvolvidos por{" "}
            <a
              href={profileSite?.url ?? githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {profile?.name ?? ownerName}
              <span className="sr-only"> (nova aba)</span>
            </a>
            . Abra um projeto para ver como foi feito.
          </p>
          <div className="actions">
            <ExternalLink
              className="button"
              href={profile?.url ?? githubProfileUrl}
            >
              Ver GitHub
            </ExternalLink>
          </div>
        </div>
      </section>
      <div className="band band-ink">
        <section id="projetos" aria-labelledby="projects-title">
          <h2 id="projects-title">Projetos</h2>
          <CatalogNotice projects={projects} status={status} />
          {projects.length > 0 && (
            <ProjectList>
              {projects.map((project, index) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  isInitiallyOpen={index === initiallyOpenIndex}
                />
              ))}
            </ProjectList>
          )}
        </section>
        <Contact profile={profile} />
      </div>
      <ScrollReveal />
    </main>
  );
}
