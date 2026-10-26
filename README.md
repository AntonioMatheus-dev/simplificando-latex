# Simplificando o LaTeX

Plataforma web educacional pública que reúne conteúdos para apoiar estudantes iniciantes no aprendizado de LaTeX e na elaboração de trabalhos acadêmicos. O site não compila documentos LaTeX e não substitui editores como Overleaf.

## Stack e requisitos

- Astro 7.2 com geração estática.
- TypeScript em modo estrito.
- Astro Content Collections com conteúdo Markdown e schemas Zod.
- Integrações MDX e Sitemap.
- CSS em layouts, componentes e folha global; Tailwind não está configurado.
- Shiki para realce dos blocos de código LaTeX/TeX.
- Node.js `^20.19.0` ou `>=22.12.0` e npm.

## Executar localmente

```bash
npm install
npm run dev
```

O Astro informa a URL local ao iniciar (por padrão, `http://localhost:4321`).

```bash
npm run build
npm run preview
npx --no-install tsc --noEmit
```

Não há script nem suíte de testes automatizados configurados no `package.json`.

## Estrutura

```text
src/
  components/       Componentes Astro de conteúdo, navegação e interface
  content/          Markdown das coleções tutoriais, roteiros, exemplos,
                    templates e erros
  integrations/     Integração que gera o índice estático de busca
  layouts/          Layouts globais e de conteúdo
  pages/            Rotas estáticas e páginas por slug
  styles/           Estilos globais
  utils/            Utilitários de conteúdo
public/
  templates/        Arquivos .tex servidos para download e prévia
docs/               Contexto, requisitos, pesquisa e decisões arquiteturais
```

As páginas incluem início, navegação por tópicos e listas/detalhes para tutoriais, roteiros, exemplos, templates e erros. Consulte [docs/DOCUMENTACAO-COMPLETA.md](./docs/DOCUMENTACAO-COMPLETA.md) para a visão detalhada.

## Conteúdo e descoberta

As coleções usam metadados em português definidos em [src/content.config.ts](./src/content.config.ts): `titulo`, `descricao`, `tipo`, `topico` e, quando aplicável, `tipoTrabalho`, `dificuldade`, `etapa`, `preRequisitos`, `tags` e `arquivo`. Tópico é a taxonomia principal; as demais classificações apoiam a filtragem.

O índice `search-index.json` é gerado no build a partir das coleções, incluindo erros. A busca no cabeçalho pesquisa títulos, descrições, tags e classificações sem backend. A página `/topicos` lista os tópicos e oferece filtros secundários de tipo de trabalho, dificuldade e etapa.

Os templates são arquivos `.tex` em `public/templates/`, com prévia do mesmo arquivo na página de detalhe e download direto.

## Documentação do projeto

- [Contexto e vocabulário](./CONTEXT.md)
- [Requisitos funcionais](./docs/requisitos/requisitos-funcionais.md)
- [Requisitos não funcionais](./docs/requisitos/requisitos-nao-funcionais.md)
- [Matriz de rastreabilidade](./docs/requisitos/matriz-rastreabilidade.md)
- [Decisões arquiteturais](./docs/adr/)
