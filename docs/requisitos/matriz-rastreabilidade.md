# Matriz de Rastreabilidade de Requisitos

A matriz relaciona evidências, necessidades, requisitos, implementação e validação. As implementações abaixo foram conferidas no código atual. Build e typecheck são validações técnicas; testes funcionais com usuários continuam pendentes.

Essa relação permite acompanhar a origem dos requisitos e verificar se as necessidades identificadas durante a etapa de levantamento foram contempladas durante o desenvolvimento da plataforma.

## 1. Rastreabilidade dos requisitos funcionais

| Evidência | Necessidade identificada | Requisito | Prioridade | Implementação | Teste/validação |
|---|---|---|---|---|---|
| Participantes indicaram dificuldade em encontrar materiais adequados e interesse por busca. | Facilitar a localização dos conteúdos. | **RF-001 — Pesquisa de conteúdos** | Alta | `Search.astro`, `search-index.ts`, `Header.astro` | Build e typecheck passaram; teste funcional/usabilidade pendente. |
| Participantes demonstraram preferência por organização por trabalho e tópico. | Organizar conteúdos e oferecer filtros complementares. | **RF-002 — Organização dos conteúdos** | Alta | `pages/topicos/`, `ContentFilters.astro`, `content.config.ts` | Build e typecheck passaram; teste funcional/usabilidade pendente. |
| Tutoriais passo a passo foram apontados como úteis. | Oferecer orientação progressiva. | **RF-003 — Tutoriais passo a passo** | Alta | `pages/tutoriais/`, `src/content/tutoriais/` | Build e typecheck passaram; teste funcional/usabilidade pendente. |
| Roteiros práticos foram apontados como úteis. | Orientar tarefas específicas. | **RF-004 — Roteiros práticos** | Alta | `pages/roteiros/`, `src/content/roteiros/` | Build e typecheck passaram; teste funcional/usabilidade pendente. |
| Exemplos de código comentados foram apontados como úteis. | Demonstrar comandos LaTeX com explicação. | **RF-005 — Exemplos de código comentados** | Alta | `pages/exemplos/`, `src/content/exemplos/`, configuração Shiki | Build e typecheck passaram; teste funcional/usabilidade pendente. |
| Participantes relataram dificuldade com comandos e sintaxe. | Facilitar a compreensão dos comandos. | **RF-006 — Explicação dos comandos** | Alta | Seções de explicação em `src/content/tutoriais/` e `src/content/exemplos/` | Build e typecheck passaram; teste de compreensão pendente. |
| Templates foram apontados como úteis e difíceis de encontrar. | Disponibilizar modelos de ponto de partida com prévia e download. | **RF-007 — Templates/modelos** | Alta | `pages/templates/`, `public/templates/`, conteúdo `src/content/templates/` | Build e typecheck passaram; teste de download/usabilidade pendente. |
| ABNT foi apontada como importante. | Auxiliar a aplicação de normas acadêmicas. | **RF-008 — Conteúdos sobre normas acadêmicas** | Alta | `src/content/roteiros/formatar-trabalho-abnt.md`, `src/content/exemplos/documento-completo-abnt.md` | Build e typecheck passaram; revisão de conteúdo/usabilidade pendente. |
| Identificação e correção de erros foi uma dificuldade relatada. | Fornecer causas e orientações para erros comuns. | **RF-009 — Orientação sobre erros** | Alta | `pages/erros/`, `src/content/erros/`, busca global | Build e typecheck passaram; teste funcional/usabilidade pendente. |
| Instalação e configuração apareceram entre as dificuldades. | Orientar a preparação do ambiente. | **RF-010 — Orientação de instalação e configuração** | Média | `src/content/tutoriais/guia-instalacao-latex.md` | Build e typecheck passaram; revisão dos passos e teste com usuários pendentes. |
| Cópia de exemplos foi apontada como útil. | Facilitar a reutilização do código. | **RF-011 — Cópia de código** | Média | `src/components/ui/CopyButton.astro` | Build e typecheck passaram; teste em navegadores pendente. |
| Destaque de sintaxe foi apontado como útil. | Melhorar a leitura do código. | **RF-012 — Destaque de sintaxe** | Média | `astro.config.mjs` (Shiki) e blocos Markdown LaTeX/TeX | Build e typecheck passaram; inspeção visual/teste em navegadores pendente. |
| Um participante sugeriu pré-visualização em tempo real. | Investigar a necessidade de compilar código no site. | **RF-013 — Pré-visualização/execução de LaTeX** | Fora do escopo (ADR-0001) | — | — |

## 2. Rastreabilidade dos requisitos não funcionais

| Evidência | Necessidade identificada | Requisito | Prioridade | Implementação | Teste/validação |
|---|---|---|---|---|---|
| A maioria dos participantes indicou computador/notebook como dispositivo utilizado. | Garantir boa experiência em diferentes tamanhos de tela. | **RNF-001 — Interface responsiva** | Alta | `BaseLayout.astro`, `Header.astro`, `SidebarLeft.astro`, estilos responsivos | Build e typecheck passaram; teste em diferentes viewports pendente. |
| Os participantes destacaram a necessidade de conteúdos simples e claros. | Reduzir a complexidade da experiência de aprendizagem. | **RNF-002 — Simplicidade e intuitividade** | Alta | Navegação e componentes de conteúdo em `src/components/` e `src/pages/` | Build e typecheck passaram; avaliação de usabilidade pendente. |
| Os participantes relataram a necessidade de conteúdos organizados e exemplos claros. | Manter apresentação consistente e navegação previsível. | **RNF-003 — Organização e consistência da interface** | Alta | `BaseLayout.astro`, componentes de navegação e páginas de listagem/detalhe | Build e typecheck passaram; avaliação de navegação pendente. |
| Não houve pergunta específica sobre desempenho no questionário. | Garantir experiência de navegação adequada. | **RNF-004 — Desempenho** | Média | Geração estática do Astro e índice de busca local | Build passou; benchmark de desempenho pendente. |
| O público pesquisado utiliza predominantemente computadores/notebooks. | Garantir funcionamento nos navegadores previstos. | **RNF-005 — Compatibilidade com navegadores** | Alta | Aplicação Astro estática; componentes client-side em `src/components/ui/` | Build e typecheck passaram; testes cross-browser pendentes. |
| Não houve pergunta específica sobre padrões Web no questionário. | Garantir compatibilidade técnica da aplicação. | **RNF-006 — Compatibilidade com padrões Web** | Média | HTML/CSS/JavaScript gerados pelo Astro em `src/` | Build passou; auditoria de conformidade pendente. |
| A plataforma deverá receber novos conteúdos e funcionalidades. | Facilitar manutenção e alterações futuras. | **RNF-007 — Manutenibilidade** | Alta | Content Collections e schemas em `src/content.config.ts`; TypeScript | Build e typecheck passaram; revisão de manutenção pendente. |
| Não houve pergunta específica sobre acessibilidade no questionário. | Adotar boas práticas de acessibilidade na interface. | **RNF-008 — Acessibilidade** | Alta | Rótulos e mensagens acessíveis em `Search.astro`; semântica distribuída nos componentes | Build passou; auditoria de acessibilidade pendente. |
| Participantes apontaram interesse em exemplos claros e explicações simples. | Apresentar textos e códigos de forma compreensível. | **RNF-009 — Legibilidade dos conteúdos** | Alta | Markdown em `src/content/` e configuração Shiki em `astro.config.mjs` | Build passou; revisão editorial/visual pendente. |
| A plataforma deverá receber novos tutoriais, roteiros, exemplos e modelos. | Permitir crescimento sem alterações estruturais desnecessárias. | **RNF-010 — Evolutividade** | Média | Loaders glob de Content Collections em `src/content.config.ts`; geração de rotas por collection | Build e typecheck passaram; teste de inclusão de novo conteúdo pendente. |

## 3. Evidências principais utilizadas

As principais evidências utilizadas para a definição dos requisitos funcionais foram:

* dificuldade relacionada a **comandos e sintaxe**;
* dificuldade na **identificação e correção de erros**;
* dificuldade com **instalação e configuração**;
* dificuldade na **compreensão da estrutura dos documentos**;
* dificuldade com **formatação, tabelas e normas acadêmicas**;
* dificuldade para encontrar **materiais adequados**;
* percepção de que as informações estão **espalhadas em diferentes fontes**;
* dificuldade para encontrar **modelos prontos**;
* interesse por **tutoriais passo a passo**;
* interesse por **exemplos de código comentados**;
* interesse por **templates/modelos prontos**;
* preferência por organização por **tipo de trabalho acadêmico** e **assunto/tópico**;
* interesse por **busca de conteúdos**;
* interesse por **explicação dos comandos**;
* interesse por **roteiros para tarefas específicas**.

Essas evidências foram obtidas no questionário inicial utilizado para levantamento das dificuldades, necessidades e expectativas dos estudantes em relação ao LaTeX e à plataforma proposta.

As respostas abertas também reforçaram necessidades relacionadas a instalação, estrutura dos documentos, compreensão de erros, tutoriais, exemplos, categorias e organização dos conteúdos.

## 4. Observação sobre requisitos ainda não consolidados

O **RF-013 — Pré-visualização/execução de LaTeX** foi excluído do escopo do MVP conforme decisão registrada em **ADR-0001**. A sugestão apareceu em uma resposta aberta, porém uma única manifestação não é suficiente, isoladamente, para determinar que esse recurso faça parte do escopo obrigatório da primeira versão da plataforma.

A funcionalidade permanece documentada como possibilidade de evolução futura no `requisitos-funcionais.md` (seção "Evolução futura").

## 5. Atualização da matriz durante o desenvolvimento

A matriz deve ser atualizada ao longo do projeto. A coluna **Implementação** identifica os componentes, páginas ou módulos responsáveis pelo requisito.

A coluna **Teste/validação** distingue validações técnicas já executadas de testes funcionais, de usabilidade, acessibilidade, desempenho e compatibilidade que ainda precisam ser realizados.

O fluxo esperado de rastreabilidade é:

**Evidência → Necessidade → Requisito → Ticket → Implementação → Teste → Validação**

Essa estrutura permite verificar não apenas se uma funcionalidade foi desenvolvida, mas também se sua implementação está relacionada a uma necessidade identificada durante a pesquisa.
