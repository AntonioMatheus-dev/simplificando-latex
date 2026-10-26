# Configuração técnica atual

Este arquivo registra a configuração presente no repositório, não o estado histórico do primeiro scaffold.

## Stack

- Astro 7.2.1 com saída estática.
- TypeScript estrito e alias `@/*` para `src/*`.
- Astro Content Collections com schemas Zod e conteúdo Markdown.
- Integrações `@astrojs/mdx`, `@astrojs/sitemap` e gerador local do índice de busca.
- Shiki configurado para `latex` e `tex` com tema `github-dark`.
- CSS em componentes/layouts e `src/styles/global.css`; Tailwind não está instalado.
- Node.js `^20.19.0` ou `>=22.12.0`.

As versões declaradas e os scripts npm estão em [package.json](./package.json); as versões resolvidas estão em [package-lock.json](./package-lock.json).

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
npx --no-install tsc --noEmit
```

O servidor de desenvolvimento do Astro usa a porta 4321 por padrão e imprime a URL disponível no terminal. Não há script `test` configurado.

## Organização da aplicação

- `src/pages/`: página inicial, navegação por tópicos e listas/detalhes estáticos para as cinco coleções.
- `src/content/`: tutoriais, roteiros, exemplos, templates e erros em Markdown.
- `src/content.config.ts`: schemas e enums compartilhados pelas collections.
- `src/components/`: componentes de conteúdo, navegação e interface, incluindo busca no cabeçalho, filtros e cópia de código.
- `src/layouts/`: estrutura global e layout de conteúdo.
- `src/integrations/search-index.ts`: gera `search-index.json` no diretório de build; não consulta serviços externos.
- `public/templates/`: arquivos `.tex` usados na prévia e no download.

## Validação

Execute `npm run build` para validar as collections e gerar o site, e `npx --no-install tsc --noEmit` para verificar os tipos. Testes de uso com estudantes e aplicação do SUS fazem parte da validação do produto descrita em `CONTEXT.md`; não são substituídos por uma suíte automatizada do repositório.
