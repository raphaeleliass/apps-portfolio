import type { Heading, Root, RootContent } from "mdast";
import { fromMarkdown } from "mdast-util-from-markdown";
import { toString as textOf } from "mdast-util-to-string";

const decisionsTitle = /decis(ão|ões)/i;
// Sections that only matter to someone running the code.
const setupTitle =
  /instala|configura|execut|rodar|come[çc]ando|pr[ée]-requisito|desenvolvimento local|scripts|deploy|getting started|install|setup/i;

function isHeading(node: RootContent): node is Heading {
  return node.type === "heading";
}

/** Reads the list under the README's "Decisões técnicas" heading, so the repository stays the only source. */
export function readDecisions(readme: string): string[] {
  const { children } = fromMarkdown(readme);
  const start = children.findIndex(
    (node) => isHeading(node) && decisionsTitle.test(textOf(node)),
  );
  if (start === -1) return [];
  const decisionsHeading = children[start] as Heading;
  const decisions: string[] = [];
  for (const node of children.slice(start + 1)) {
    if (isHeading(node) && node.depth <= decisionsHeading.depth) break;
    if (node.type === "list")
      decisions.push(...node.children.map((item) => textOf(item).trim()));
  }
  return decisions.filter(Boolean);
}

/** Remark plugin: drops the repeated title, links diagrams to GitHub and folds setup steps into <details>. */
export function remarkReadmeStructure({ repository }: { repository: string }) {
  return (tree: Root) => {
    const body = tree.children.filter(
      (node, index) =>
        node.type !== "thematicBreak" &&
        !(index === 0 && isHeading(node) && node.depth === 1),
    );
    const visible: RootContent[] = [];
    const setup: RootContent[] = [];
    let isSetupSection = false;
    for (const node of body) {
      if (isHeading(node) && node.depth <= 2)
        isSetupSection = setupTitle.test(textOf(node));
      const content: RootContent =
        node.type === "code" && node.lang === "mermaid"
          ? {
              type: "paragraph",
              children: [
                {
                  type: "link",
                  url: `${repository}#readme`,
                  children: [{ type: "text", value: "Ver diagrama no GitHub" }],
                },
              ],
            }
          : node;
      (isSetupSection ? setup : visible).push(content);
    }
    if (setup.length > 0)
      visible.push({
        type: "blockquote",
        data: { hName: "details" },
        children: [
          {
            type: "paragraph",
            data: { hName: "summary" },
            children: [{ type: "text", value: "Como executar" }],
          },
          ...(setup as Root["children"] as never[]),
        ],
      });
    tree.children = visible;
  };
}
