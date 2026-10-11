# 03: Busca estática no cliente

**What to build:** Implementar busca de conteúdos por palavras-chave utilizando índice gerado durante o build, sem necessidade de backend. A busca deve considerar títulos, descrições e metadados dos conteúdos (ADR-0005).

**Blocked by:** 01 — Alinhar Content Collections ao ADR-0011

**Status:** ready-for-agent

- [ ] Componente de busca está presente em todas as páginas
- [ ] Busca indexa títulos, descrições e tags dos conteúdos
- [ ] Resultados são exibidos ao digitar termos de busca
- [ ] Resultados mostram título, descrição, tipo e tópico de cada conteúdo
- [ ] Busca funciona sem conexão com a internet (após build)
- [ ] Busca é limitada ao conteúdo publicado e indexado
- [ ] Performance da busca é adequada (sem travamentos)
