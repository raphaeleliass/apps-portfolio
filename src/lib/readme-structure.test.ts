import { expect, test } from "bun:test";
import { readDecisions } from "./readme-structure";

test("reads only the items under the decisions heading, as plain text", () => {
  const readme = `# App

- Fora da seção

## Como funciona

### Decisões técnicas

- Valores em \`centavos\` **inteiros**.
- Confirmação idempotente.

## Tecnologias

- Hono`;
  expect(readDecisions(readme)).toEqual([
    "Valores em centavos inteiros.",
    "Confirmação idempotente.",
  ]);
});

test("a README without that section yields nothing, even when code mentions it", () => {
  expect(readDecisions("# App\n\nTexto.")).toEqual([]);
  expect(readDecisions("```md\n## Decisões técnicas\n- x\n```")).toEqual([]);
});
