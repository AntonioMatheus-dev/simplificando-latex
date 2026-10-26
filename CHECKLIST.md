# Estado atual da plataforma

Este checklist descreve o código presente no repositório, e não o scaffold inicial.

## Aplicação

- [x] Astro com geração estática e TypeScript estrito.
- [x] Coleções de conteúdo: tutoriais, roteiros, exemplos, templates e erros.
- [x] Página inicial e navegação por tópicos.
- [x] Listas e páginas de detalhe por slug para as cinco coleções.
- [x] Busca no cabeçalho usando índice JSON gerado no build, sem backend.
- [x] Busca inclui tutoriais, roteiros, exemplos, templates e erros.
- [x] Filtros secundários por tipo de trabalho, dificuldade e etapa em `/topicos`.
- [x] Prévia do arquivo `.tex` e download nas páginas de template.
- [x] Orientação de instalação para Windows, Ubuntu/Debian, Fedora e Arch Linux.
- [x] Realce de sintaxe LaTeX/TeX configurado por Shiki.
- [x] Botão de cópia dos blocos de código renderizados pelo Shiki.

## Conteúdo atual

| Coleção | Arquivos Markdown |
|---|---:|
| Tutoriais | 9 |
| Roteiros | 3 |
| Exemplos | 10 |
| Templates | 3 |
| Erros | 8 |

Os metadados e valores permitidos estão definidos em `src/content.config.ts`. Os três arquivos de download ficam em `public/templates/`.

## Validação executada

- [x] `npm run build` — concluído com 50 páginas estáticas.
- [x] `npx --no-install tsc --noEmit` — concluído sem diagnósticos.
- [ ] Testes automatizados — não há script ou suíte de testes configurados no `package.json`.
- [ ] Testes de uso com estudantes e aplicação do SUS — validação do produto ainda prevista em `CONTEXT.md`.
