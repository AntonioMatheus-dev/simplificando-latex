# Visão geral da arquitetura

## Contexto

O Simplificando LaTeX é uma plataforma educacional pública, gerada como site estático com Astro. O navegador recebe páginas e recursos estáticos; não há backend de aplicação, banco de dados, autenticação ou compilação LaTeX no site.

## Componentes e responsabilidades

| Parte | Responsabilidade |
|---|---|
| `src/content/` | Armazenar tutoriais, roteiros, exemplos, templates e orientações sobre erros em Markdown. |
| `src/content.config.ts` | Declarar collections e validar metadados com schemas Zod. |
| `src/pages/` | Gerar a página inicial, listagens, tópicos e páginas estáticas de detalhe. |
| `src/components/` | Reutilizar navegação, filtros, busca, cards e controles de código. |
| `src/layouts/` | Compartilhar a estrutura visual das páginas. |
| `src/integrations/search-index.ts` | Gerar o índice JSON de busca durante o build. |
| `public/templates/` | Servir arquivos `.tex` para prévia textual e download. |
| Astro build | Validar e transformar conteúdo e componentes em arquivos estáticos para publicação. |

## Fluxos principais

### Publicação de conteúdo

1. Um autor adiciona ou atualiza um arquivo Markdown na collection correspondente.
2. O schema em `src/content.config.ts` valida os metadados durante o build.
3. As páginas de listagem e detalhe consultam as collections e geram rotas estáticas.
4. A integração de busca lê os arquivos Markdown das cinco collections e escreve `search-index.json` no diretório de saída.
5. O host estático publica as páginas e os recursos gerados.

### Busca

O navegador baixa o índice JSON no componente `src/components/ui/Search.astro`. A busca é executada localmente, sem enviar a consulta a um servidor. O índice abrange tutoriais, roteiros, exemplos, templates e erros, com metadados de classificação e tags.

### Templates

A descrição do template fica em `src/content/templates/`; o arquivo `.tex` correspondente fica em `public/templates/`. A página estática de detalhe exibe uma prévia como texto e oferece o download. Não há compilação nem execução desse arquivo na plataforma.

## Limites arquiteturais

- Não há persistência de usuário ou dados de sessão.
- Não há serviços de API próprios.
- A busca e os filtros operam no navegador sobre dados publicados estaticamente.
- Alterações de conteúdo são publicadas junto com um novo build do site.
- O schema técnico em `src/content.config.ts` é a fonte de verdade para os formatos de metadados aceitos.

## Referências

- [Contexto técnico](../CONTEXTO-TECNICO-PARA-IA.md)
- [Requisitos funcionais](../requisitos/requisitos-funcionais.md)
- [Matriz de rastreabilidade](../requisitos/matriz-rastreabilidade.md)
- [ADRs](../adr/)