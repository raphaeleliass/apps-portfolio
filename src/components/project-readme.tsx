/** biome-ignore-all lint/a11y/noNoninteractiveTabindex: Scrollable tables need keyboard focus. */
import { toString as textOf } from "mdast-util-to-string";
import Markdown, { defaultUrlTransform, type ExtraProps } from "react-markdown";
import remarkGfm from "remark-gfm";
import { remarkReadmeStructure } from "@/lib/readme-structure";

const localAddress = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/;

type TableNode = ExtraProps["node"];

function columnNames(table: TableNode): string {
  const headerRow = table?.children
    .flatMap((section) => ("children" in section ? section.children : []))
    .find((row) => row.type === "element" && row.tagName === "tr");
  if (!headerRow || !("children" in headerRow)) return "README";
  return headerRow.children
    .filter((cell) => cell.type === "element")
    .map((cell) => textOf(cell))
    .filter(Boolean)
    .join(", ");
}

export function ProjectReadme({
  source,
  repository,
}: {
  source: string;
  repository: string;
}) {
  return (
    <article className="markdown-body" aria-label="README do projeto">
      <Markdown
        remarkPlugins={[remarkGfm, [remarkReadmeStructure, { repository }]]}
        skipHtml
        urlTransform={(url, key) => {
          const safe = defaultUrlTransform(url);
          if (!safe) return "";
          const base =
            key === "src"
              ? `${repository.replace("https://github.com/", "https://raw.githubusercontent.com/")}/HEAD/`
              : `${repository}/blob/HEAD/`;
          try {
            return new URL(
              safe,
              url.startsWith("#") ? `${repository}#readme` : base,
            ).href;
          } catch {
            return "";
          }
        }}
        components={{
          h1: ({ children }) => <h2>{children}</h2>,
          h2: ({ children }) => <h3>{children}</h3>,
          h3: ({ children }) => <h4>{children}</h4>,
          h4: ({ children }) => <h5>{children}</h5>,
          h5: ({ children }) => <h6>{children}</h6>,
          // An address on the developer's own machine leads nowhere for a visitor.
          a: ({ children, href }) =>
            href && localAddress.test(href) ? (
              <code>{children}</code>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
                <span className="sr-only"> (nova aba)</span>
              </a>
            ),
          // Named after its column headers, so several tables can be told apart.
          table: ({ children, node }) => (
            <section
              className="markdown-table"
              aria-label={`Tabela: ${columnNames(node)}`}
              tabIndex={0}
            >
              <table>{children}</table>
            </section>
          ),
        }}
      >
        {source}
      </Markdown>
    </article>
  );
}
