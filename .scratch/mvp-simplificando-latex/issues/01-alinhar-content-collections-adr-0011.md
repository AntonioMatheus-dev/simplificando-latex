# 01: Alinhar Content Collections ao ADR-0011

**What to build:** Atualizar o schema das Content Collections para refletir o modelo de conteúdo definido no ADR-0011, incluindo todos os metadados obrigatórios e opcionais. Revisar tipos e conteúdos existentes para garantir compatibilidade com o novo modelo, sem quebrar as páginas atuais.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Schema de `tutoriais` inclui campos: `titulo`, `descricao`, `tipo`, `topico`, `tipoTrabalho`, `dificuldade`, `etapa`, `preRequisitos`, `tags`
- [ ] Schema de `roteiros` inclui os mesmos campos que `tutoriais`
- [ ] Schema de `exemplos` inclui campos: `titulo`, `descricao`, `tipo`, `topico`, `tipoTrabalho`, `dificuldade`, `tags`
- [ ] Schema de `templates` inclui campos: `titulo`, `descricao`, `tipo`, `topico`, `tipoTrabalho`, `tags`
- [ ] Campos `topico` usam enum com valores: estrutura, formatacao, imagens, tabelas, equacoes, citacoes, referencias, normas-abnt, erros, instalacao-configuracao
- [ ] Campos `tipo` usam enum com valores: tutorial, roteiro, exemplo, template
- [ ] Campos `tipoTrabalho` usam enum com valores: tcc, artigo, trabalho-disciplina, relatorio, apresentacao, geral
- [ ] Campos `dificuldade` usam enum com valores: basico, intermediario, avancado
- [ ] Campos `etapa` usam enum com valores: iniciacao, estruturacao, formatacao, elementos, citacoes-referencias, revisao, finalizacao
- [ ] Conteúdos existentes são atualizados para usar os novos campos do schema
- [ ] Páginas existentes continuam funcionando sem erros após atualização do schema
- [ ] Build do projeto completa sem erros
