# Modelo de conteúdo com metadados

A plataforma será composta por conteúdos educacionais com estrutura e metadados padronizados. A definição do modelo de conteúdo é anterior à implementação porque afeta a estrutura das Content Collections do Astro, a busca (RF-001), a organização (RF-002) e a criação dos conteúdos.

O modelo distingue metadados obrigatórios (para classificação e busca) de metadados opcionais (para filtros secundários). Tópicos são a taxonomia principal; tipo de trabalho, dificuldade e etapa funcionam como filtros. Tags complementam a classificação sem criar novos tópicos.

**Decisão:** O modelo de conteúdo inclui os seguintes metadados:

Campos obrigatórios: `titulo`, `descricao`, `tipo` (tutorial|roteiro|exemplo|template|erro), `topico`.

Campos opcionais: `tipoTrabalho` (tcc|artigo|trabalho-disciplina|relatorio|apresentacao|geral), `dificuldade` (basico|intermediario|avancado), `etapa` (iniciacao|estruturacao|formatacao|elementos|citacoes-referencias|revisao|finalizacao), `preRequisitos`, `tags`.

Tópicos: estrutura, formatacao, imagens, tabelas, equacoes, citacoes, referencias, normas-abnt, erros, instalacao-configuracao.

**Alternativas consideradas**
- Modelo sem etapa: rejeitado — a evidência do questionário mostra preferência por organização por etapas de elaboração (6/14).
- Modelo com mais níveis de dificuldade: rejeitado — três níveis são suficientes para o MVP, sem complicar a classificação.
- Modelo sem tags: rejeitado — tags permitem classificar assuntos específicos sem criar novos tópicos.
