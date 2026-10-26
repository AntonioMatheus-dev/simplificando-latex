# Formato único com seções variantes para tutoriais e roteiros

Tutoriais passo a passo (RF-003) e roteiros práticos (RF-004) atendem à mesma necessidade central — orientar o estudante de forma prática e organizada — mas possuem diferenças de apresentação. Criar dois modelos técnicos distintos aumentaria a complexidade de manutenção e expansão do conteúdo sem benefício proporcional para o MVP.

Um formato único com seções opcionais permite diferenciar tutorial e roteiro quando isso trouxer valor educacional, sem duplicar estrutura técnica. A estrutura base (título, descrição, objetivo, pré-requisitos, etapas, código, explicações) é comum; as seções variantes (objetivo de aprendizagem, exercícios, checklist, resultado esperado) são opcionais conforme o tipo.

**Decisão:** Tutoriais e roteiros serão representados por um mesmo tipo de conteúdo com estrutura base comum e seções opcionais conforme a finalidade. A definição técnica da representação (Markdown/MDX, Content Collections do Astro) fica para a etapa de especificação.

**Alternativas consideradas**
- Mesmo formato sem distinção formal: rejeitado — perde a diferenciação educacional que pode auxiliar o estudante.
- Formatos distintos com estrutura própria: rejeitado — dois modelos técnicos distintos aumentam complexidade de manutenção.
