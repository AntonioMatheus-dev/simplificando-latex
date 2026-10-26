# Requisitos Funcionais

Os requisitos funcionais representam os comportamentos e serviços que a plataforma deverá oferecer aos seus usuários. Os requisitos iniciais foram derivados das evidências obtidas no questionário aplicado aos estudantes.

## RF-001 — Pesquisa de conteúdos

**Descrição:**
O sistema deve permitir que o usuário pesquise conteúdos da plataforma por meio de palavras-chave, utilizando um índice gerado durante o processo de build, sem necessidade de backend ou banco de dados em tempo de execução.

**Escopo do MVP:**
A busca usa uma solução estática no cliente com índice gerado no build, considerando títulos, descrições e metadados dos conteúdos publicados, inclusive erros. A implementação atual utiliza JavaScript vanilla; serviços externos, backend e bibliotecas externas de busca ficam para evolução futura.

**Prioridade:** Alta.

**Origem:** Questionário inicial — busca de conteúdos e dificuldade de encontrar informações centralizadas.

---

## RF-002 — Organização dos conteúdos

**Descrição:**
O sistema deve organizar os conteúdos por tópico como taxonomia principal de navegação. As demais perspectivas (tipo de trabalho, etapa de elaboração, dificuldade) serão utilizadas como classificação e filtros secundários (ADR-0004, ADR-0011).

**Escopo do MVP:**
A navegação principal será por tópico, com os valores: estrutura, formatacao, imagens, tabelas, equacoes, citacoes, referencias, normas-abnt, erros, instalacao-configuracao. Conteúdos poderão ser associados a tipoTrabalho (tcc, artigo, trabalho-disciplina, relatorio, apresentacao, geral), etapa (iniciacao, estruturacao, formatacao, elementos, citacoes-referencias, revisao, finalizacao) e dificuldade (basico, intermediario, avancado) quando aplicável, por meio de filtros.

**Prioridade:** Alta.

**Origem:** Questionário inicial — preferência por organização por tipo de trabalho acadêmico, assunto/tópico, etapas de elaboração e nível de dificuldade.

---

## RF-003 — Tutoriais passo a passo

**Descrição:**
O sistema deve disponibilizar tutoriais passo a passo sobre os principais recursos e procedimentos do LaTeX.

**Formato (compatível com RF-004):**
Tutoriais e roteiros compartilham uma estrutura base comum (título, descrição/introdução, objetivo, pré-requisitos, conteúdo em etapas, exemplos de código e explicações). Tutoriais incluem opcionalmente: objetivo de aprendizagem, explicações conceituais, exemplos progressivos e exercícios. A definição técnica da representação (Markdown/MDX, Content Collections) fica para a especificação.

**Prioridade:** Alta.

**Origem:** Questionário inicial — preferência por tutoriais passo a passo e importância atribuída à introdução e à estrutura básica do LaTeX.

---

## RF-004 — Roteiros práticos

**Descrição:**
O sistema deve disponibilizar roteiros práticos para orientar o usuário na execução de tarefas específicas em LaTeX.

**Formato (compatível com RF-003):**
Tutoriais e roteiros compartilham uma estrutura base comum (título, descrição/introdução, objetivo, pré-requisitos, conteúdo em etapas, exemplos de código e explicações). Roteiros incluem opcionalmente: pré-requisitos detalhados, sequência de tarefas, checklist e resultado esperado. A definição técnica da representação fica para a especificação.

**Prioridade:** Alta.

**Origem:** Questionário inicial — preferência por roteiros para tarefas específicas.

---

## RF-005 — Exemplos de código comentados

**Descrição:**
O sistema deve disponibilizar exemplos de código LaTeX em blocos próprios, com destaque de sintaxe, acompanhados de uma seção de explicação que descreva os principais comandos e elementos utilizados.

**Escopo do MVP:**
Os exemplos poderão ser associados a tutoriais e roteiros (RF-003/RF-004) como parte das etapas do conteúdo. O código poderá conter comentários quando contribuir para a compreensão, mas a explicação principal ficará em seção separada. Não haverá exemplos interativos com expansão/colapso de explicações no MVP.

**Prioridade:** Alta.

**Origem:** Questionário inicial — preferência por exemplos de código comentados.

---

## RF-006 — Explicação de comandos

**Descrição:**
O sistema deve apresentar, em seção separada do código, explicações sobre os comandos LaTeX utilizados nos exemplos e tutoriais.

**Escopo do MVP:**
A explicação deve priorizar os comandos efetivamente utilizados no exemplo, evitando documentação completa da linguagem. A seção de explicação deve estar organizada de forma clara e associada ao bloco de código correspondente.

**Prioridade:** Alta.

**Origem:** Questionário inicial — dificuldade com comandos e sintaxe e interesse por explicações dos comandos apresentados.

---

## RF-007 — Templates e modelos

**Descrição:**
O sistema deve disponibilizar templates simples de documentos acadêmicos em LaTeX, com estrutura pronta e comentários explicativos. O usuário deverá poder baixar o arquivo `.tex` e utilizá-lo como ponto de partida (ADR-0003).

**Escopo do MVP:**
Templates para três tipos de documento: TCC, artigo e trabalho de disciplina. Cada template terá uma página com pré-visualização do código, botão de download e seção explicando a estrutura e como adaptá-lo. Não faz parte do MVP um sistema de configuração de templates, múltiplas variações ou gerador com campos opcionais.

**Prioridade:** Alta.

**Origem:** Questionário inicial — interesse em templates e dificuldade para encontrar modelos prontos.

---

## RF-008 — Orientações sobre normas acadêmicas

**Descrição:**
O sistema deve disponibilizar conteúdos sobre a aplicação de normas acadêmicas e formatação de trabalhos utilizando LaTeX, organizados por tarefas práticas de formatação.

**Escopo do MVP:**
O conteúdo integrará a orientação sobre a norma com sua aplicação no LaTeX, focando em tarefas como: configuração de margens e espaçamento, estrutura de elementos pré-textuais, citações, referências, figuras, tabelas e outros elementos relevantes. A explicação da norma será suficiente para que o estudante compreenda o que precisa ser feito, sem reproduzir ou aprofundar integralmente as normas da ABNT. Esse conteúdo poderá ser integrado aos tutoriais e roteiros (RF-003/RF-004).

**Prioridade:** Alta.

**Origem:** Questionário inicial — importância da formatação segundo normas acadêmicas/ABNT e dificuldade relacionada à adequação às normas.

---

## RF-009 — Orientação sobre erros

**Descrição:**
O sistema deve disponibilizar orientações para identificação, interpretação e correção de erros comuns em LaTeX, por meio de duas abordagens complementares.

**Escopo do MVP:**
Uma lista de erros comuns como referência rápida (mensagem/tipo de erro, causa possível, orientação de correção), e orientações contextualizadas nos tutoriais e roteiros (RF-003/RF-004), abordando erros relevantes para a tarefa em execução. O foco será em erros de compilação, sintaxe, estrutura e formatação. Não será implementado sistema automático de diagnóstico ou correção.

**Prioridade:** Alta.

**Origem:** Questionário inicial — dificuldade de identificação e correção de erros e interesse por conteúdos relacionados ao tema.

---

## RF-010 — Instalação e configuração

**Descrição:**
O sistema deve disponibilizar um guia prático para instalação e configuração de uma distribuição LaTeX recomendada para Windows e Linux.

**Escopo do MVP:**
O guia apresentará o processo de instalação passo a passo para Windows (MiKTeX) e Linux (TeX Live via gerenciador de pacotes em Ubuntu/Debian, Fedora e Arch), configuração inicial e verificação de que o ambiente está funcionando. Outras distribuições Linux não serão detalhadas, podendo ser contempladas futuramente.

**Prioridade:** Média.

**Origem:** Questionário inicial — dificuldades relacionadas à instalação e configuração.

---

## RF-011 — Cópia de código

**Descrição:**
O sistema deve permitir que o usuário copie os trechos de código LaTeX apresentados nos conteúdos.

**Prioridade:** Média.

**Origem:** Questionário inicial — interesse na possibilidade de copiar exemplos de código.

---

## RF-012 — Destaque de sintaxe

**Descrição:**
O sistema deve apresentar exemplos de código LaTeX com destaque visual de sintaxe.

**Relação com RF-005:**
O destaque de sintaxe é parte do formato de apresentação dos exemplos de código (RF-005). A tecnologia específica para syntax highlighting será definida na etapa de especificação técnica, priorizando solução compatível com a arquitetura estática do Astro.

**Prioridade:** Média.

**Origem:** Questionário inicial — interesse em exemplos de código com destaque de sintaxe.

---

## Critério de priorização

Os requisitos classificados como **Alta prioridade** apresentam evidências mais fortes no levantamento inicial, seja pela frequência das respostas, seja pela recorrência de dificuldades e necessidades relacionadas.

Os requisitos de **Média prioridade** apresentam evidências relevantes, porém com menor frequência ou menor impacto aparente sobre o objetivo central da plataforma.

Funcionalidades classificadas como **Em investigação** não devem ser utilizadas como base para decisões arquiteturais definitivas até que sejam especificadas e avaliadas.

---

## Evolução futura

As funcionalidades listadas abaixo foram identificadas em evidências qualitativas ou sugestões dos participantes, mas não foram incluídas no escopo do MVP. Podem ser reavaliadas em versões futuras, mediante nova investigação de necessidade e viabilidade.

### Pré-visualização ou compilação de código LaTeX

**Status:** Fora do escopo do MVP (decisão registrada em ADR-0001).

**Descrição:**
Possibilitar a execução/compilação de código LaTeX e a visualização do resultado diretamente na plataforma.

**Evidência original:**
 Uma resposta aberta do questionário inicial mencionou "pré-visualização em tempo real" como recurso desejável. Trata-se de evidência qualitativa de um único participante.

**Motivo da exclusão:**
O MVP foca no ensino de LaTeX por meio de tutoriais, roteiros, exemplos comentados, explicações de comandos e templates/modelos. A compilação de documentos LaTeX diretamente na plataforma acrescenta complexidade técnica significativa (segurança, execução de código, dependências de compilação) sem evidência suficiente de necessidade para a primeira versão.
