import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Contact } from "@/components/contact";
import { ExternalLink } from "@/components/external-link";
import { MessagePage } from "@/components/message-page";
import { ProjectFacts } from "@/components/project-facts";
import { ProjectReadme } from "@/components/project-readme";
import { ScrollReveal } from "@/components/scroll-reveal";
import { StructuredData } from "@/components/structured-data";
import { getCatalog } from "@/lib/github";
import { projectAnchor, projectDisplayName } from "@/lib/project-data";
import { projectSeo } from "@/lib/project-seo";
import { pageMetadata, projectStructuredData } from "@/lib/site-metadata";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { projects, status } = await getCatalog();
  if (status === "unavailable" || status === "unconfigured") {
    return {
      title: "Indisponível",
      description:
        "O catálogo de projetos está temporariamente indisponível. Tente novamente em breve.",
      robots: {
        index: false,
        follow: true,
        googleBot: { index: false, follow: true },
      },
    };
  }
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const seo = projectSeo(project);
  return pageMetadata(
    seo.title,
    seo.description,
    `/projetos/${encodeURIComponent(project.slug)}`,
  );
}
export default async function ProjectPage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const { profile, projects, status } = await getCatalog();
  if (status === "unavailable" || status === "unconfigured")
    return (
      <MessagePage
        title="Projeto indisponível no momento."
        text="Não foi possível consultar o catálogo. Tente novamente em breve."
        action={
          <a
            className="button button-solid"
            href={`/projetos/${encodeURIComponent(slug)}`}
          >
            Tentar novamente
          </a>
        }
      />
    );
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <main id="conteudo">
      <StructuredData data={projectStructuredData(project)} />
      <article className="band project-intro">
        <Link className="back" href={`/#${projectAnchor(project)}`}>
          <ArrowLeft size={16} aria-hidden="true" /> Todos os projetos
        </Link>
        <h1>{projectDisplayName(project)}</h1>
        <p className="section-text">{project.description}</p>
        <div className="actions">
          {project.website && (
            <ExternalLink
              className="button button-solid"
              href={project.website}
            >
              Abrir app
            </ExternalLink>
          )}
          <ExternalLink className="button" href={project.repository}>
            Ver código
          </ExternalLink>
        </div>
        <ProjectFacts project={project} />
        {project.readme ? (
          <section className="readme" aria-labelledby="readme-title">
            <h2 id="readme-title">README</h2>
            <p className="section-text">
              Este texto vem do repositório.{" "}
              <a
                href={`${project.repository}#readme`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ler no GitHub
                <span className="sr-only"> (nova aba)</span>
              </a>
            </p>
            <ProjectReadme
              source={project.readme}
              repository={project.repository}
            />
          </section>
        ) : (
          <p className="section-text">
            Mais informações estão disponíveis no repositório.
          </p>
        )}
      </article>
      <div className="band band-ink">
        <Contact profile={profile} />
      </div>
      <ScrollReveal />
    </main>
  );
}
