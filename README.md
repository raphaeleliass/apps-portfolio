# Raphael Elias — Apps

Hub dos aplicativos e projetos públicos de Raphael Elias, com Next.js e Cloudflare Workers.

## Funcionalidades

Catálogo de repositórios públicos fixados no GitHub, projetos que se abrem na própria lista, detalhes com README em Markdown e interface responsiva. Publicação com Next.js, OpenNext e Cloudflare Workers.

## Pré-requisitos

Node.js 22, Bun 1.4.2 e uma credencial GitHub de leitura para consultas GraphQL. Para publicar: conta Cloudflare e Wrangler autenticado.

## Instalação

```sh
bun install --frozen-lockfile
cp .dev.vars.example .dev.vars
```

## Configuração

Preencha `GITHUB_TOKEN` no arquivo local `.dev.vars` e ajuste `GITHUB_USERNAME` se necessário. Nunca versione credenciais nem use `NEXT_PUBLIC_*` para tokens. Sem token, o catálogo apresenta um estado de configuração pendente.

Em produção, configure o token no Worker:

```sh
bunx wrangler secret put GITHUB_TOKEN
```

No environment `production` do GitHub Actions, cadastre `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`. O token Cloudflare precisa de permissão para publicar Workers na conta de destino; ele é independente do token GitHub da aplicação.

Para acessar o servidor de desenvolvimento por Tailscale ou outro hostname, crie `.env.local` com `NEXT_DEV_ALLOWED_ORIGINS=seu-hostname`. Para vários hosts, separe os nomes por vírgula, sem espaços, protocolo ou porta. Esse arquivo é local e ignorado pelo Git.

## Uso

```sh
bun run dev
```

Acesse http://localhost:3000. Os repositórios fixados definem a seleção e a ordem. Configure Website/About no GitHub para habilitar a abertura do aplicativo. O catálogo tem cache de 15 minutos e pode usar a última resposta válida por até 24 horas em falhas do GitHub.

Para testar no runtime Workers e publicar:

```sh
bun run preview
bunx wrangler login
bun run deploy
```

O workflow valida PRs e publica pushes na `master` após as verificações. Também permite execução manual na `master`. O domínio `apps.raphaelelias.dev` é configurado automaticamente pelo Wrangler durante o deploy. Para reverter uma publicação, use `bunx wrangler rollback`.

## Desenvolvimento

`src/app` contém as páginas e a API; `src/components`, a interface; `src/lib`, a integração GitHub e os metadados. `/api/projects` expõe somente o catálogo público e retorna 503 quando indisponível.

## Conteúdo editorial

`src/lib/project-editorial.ts` mantém nome, resumo, situação, tecnologias e uma decisão técnica por projeto. Registre apenas o que o repositório comprova; sem decisão cadastrada, a linha não aparece. Repositórios novos usam o nome, a descrição e a linguagem do GitHub.

O visual segue o sistema de raphaelelias.dev: faixas brancas e pretas, sem alternância de tema.

## SEO e indexação

`src/lib/project-seo.ts` mantém títulos e resumos editoriais dos projetos atuais. Atualize-os quando o propósito de um aplicativo mudar. Novos repositórios usam automaticamente o nome e a descrição do GitHub. Os resumos aparecem nos metadados sociais e no JSON-LD.

Após publicar, verifique a propriedade de domínio no [Google Search Console](https://search.google.com/search-console) usando o registro DNS fornecido pelo Google. Envie `https://apps.raphaelelias.dev/sitemap.xml` e inspecione a home e as páginas dos projetos para conferir o HTML rastreado e solicitar indexação. Acompanhe consultas, impressões, cliques e páginas indexadas para orientar as próximas melhorias de conteúdo.

O sitemap e os dados estruturados ajudam na descoberta e compreensão das páginas; não garantem indexação, resultados especiais ou posições. Mantenha as descrições e os READMEs específicos de cada aplicativo: documentação padrão de scaffolding não explica seu produto aos visitantes.

```sh
bun run format
bun run typecheck
```

## Testes

```sh
bun run lint
bun run typecheck
bun test
bun run build:worker
```
