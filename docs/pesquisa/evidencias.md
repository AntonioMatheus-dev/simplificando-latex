# Evidências do Levantamento de Requisitos

## 1. Objetivo

O questionário inicial teve como objetivo identificar experiências, dificuldades, necessidades e expectativas de estudantes em relação ao uso e aprendizado do LaTeX, contribuindo para o levantamento dos requisitos da plataforma educacional proposta.

Foram analisadas **14 respostas**. Os resultados são utilizados como evidências para a identificação das necessidades dos usuários e para a definição dos requisitos funcionais iniciais da plataforma.

Os requisitos apresentados neste documento não devem ser interpretados como uma transposição direta de cada resposta individual. As respostas foram agrupadas por temas recorrentes e, a partir dessas evidências, foram inferidas necessidades que posteriormente deram origem aos requisitos funcionais.

---

## 2. Síntese das evidências

| Evidência                                                                           | Resultado |
| ----------------------------------------------------------------------------------- | --------: |
| Participantes que apontaram comandos e sintaxe como dificuldade                     |      9/14 |
| Participantes que apontaram identificação e correção de erros como dificuldade      |      8/14 |
| Participantes que apontaram instalação/configuração como dificuldade                |      7/14 |
| Participantes que apontaram dificuldade na estrutura de documentos                  |      6/14 |
| Participantes que apontaram informações espalhadas como problema dos materiais      |      6/14 |
| Participantes que apontaram dificuldade para encontrar modelos prontos              |      6/14 |
| Participantes que consideraram tutoriais passo a passo úteis                        |      9/14 |
| Participantes que consideraram exemplos de código comentados úteis                  |      9/14 |
| Participantes que consideraram templates/modelos prontos úteis                      |      9/14 |
| Participantes que consideraram roteiros para tarefas específicas úteis              |      9/14 |
| Participantes que consideraram explicação dos comandos úteis                        |      9/14 |
| Participantes que consideraram busca de conteúdos útil                              |     10/14 |
| Participantes que consideraram conteúdo sobre ABNT importante                       |     10/14 |
| Participantes que consideraram estrutura básica de documentos importante            |     11/14 |
| Participantes que consideraram introdução ao LaTeX importante                       |     11/14 |
| Participantes que utilizariam a plataforma principalmente em computador/notebook    |     13/14 |
| Participantes que classificaram uma plataforma centralizada como útil ou muito útil |     13/14 |

---

## 3. Relação entre evidências, necessidades e requisitos

### 3.1 Busca e centralização de conteúdos

**Evidências:**
10 dos 14 participantes indicaram a busca de conteúdos como um recurso útil. Além disso, 6 participantes apontaram como problema a existência de informações espalhadas em diferentes fontes.

**Necessidade:**
Encontrar conteúdos relacionados ao LaTeX de forma centralizada e rápida.

**Requisito funcional:**
**RF-001 — O sistema deve permitir que o usuário pesquise conteúdos da plataforma por meio de palavras-chave.**

**Prioridade:** Alta.

---

### 3.2 Organização dos conteúdos

**Evidências:**
9 dos 14 participantes preferem a organização por tipo de trabalho acadêmico, 8 por assunto/tópico, 6 por etapas de elaboração do documento e 6 por nível de dificuldade.

**Necessidade:**
Localizar conteúdos por diferentes perspectivas de organização, considerando o contexto do trabalho que o estudante está desenvolvendo.

**Requisito funcional:**
**RF-002 — O sistema deve organizar os conteúdos em categorias relacionadas aos temas e às atividades de elaboração de trabalhos acadêmicos.**

**Prioridade:** Alta.

---

### 3.3 Tutoriais passo a passo

**Evidências:**
9 dos 14 participantes indicaram tutoriais passo a passo como formato útil. A estrutura básica dos documentos e a introdução ao LaTeX foram consideradas importantes por 11 participantes.

**Necessidade:**
Aprender LaTeX de maneira gradual, com orientações sequenciais.

**Requisito funcional:**
**RF-003 — O sistema deve disponibilizar tutoriais passo a passo sobre os principais recursos e procedimentos do LaTeX.**

**Prioridade:** Alta.

---

### 3.4 Roteiros para tarefas específicas

**Evidências:**
9 dos 14 participantes indicaram roteiros para tarefas específicas como recurso útil.

**Necessidade:**
Executar tarefas específicas por meio de orientações práticas e organizadas.

**Requisito funcional:**
**RF-004 — O sistema deve disponibilizar roteiros práticos para orientar o usuário na execução de tarefas específicas em LaTeX.**

**Prioridade:** Alta.

---

### 3.5 Exemplos de código comentados

**Evidências:**
9 dos 14 participantes indicaram exemplos de código comentados como formato útil.

**Necessidade:**
Aprender por meio de exemplos práticos e compreender a finalidade dos trechos de código apresentados.

**Requisito funcional:**
**RF-005 — O sistema deve disponibilizar exemplos de código LaTeX acompanhados de explicações sobre sua utilização.**

**Prioridade:** Alta.

---

### 3.6 Explicação da sintaxe e dos comandos

**Evidências:**
9 dos 14 participantes apontaram comandos e sintaxe como uma das principais dificuldades. Outros 9 indicaram a explicação dos comandos apresentados nos exemplos como recurso útil.

As respostas abertas também mencionaram dificuldades relacionadas à compreensão da sintaxe, dos comandos e da estrutura do LaTeX.

**Necessidade:**
Compreender a função e a utilização dos comandos apresentados nos conteúdos.

**Requisito funcional:**
**RF-006 — O sistema deve apresentar explicações sobre os comandos LaTeX utilizados nos exemplos e tutoriais.**

**Prioridade:** Alta.

---

### 3.7 Templates e modelos prontos

**Evidências:**
9 dos 14 participantes indicaram templates/modelos prontos como recurso útil. Além disso, 6 participantes apontaram dificuldade para encontrar modelos prontos.

**Necessidade:**
Ter modelos que possam ser utilizados como ponto de partida para diferentes tipos de trabalhos acadêmicos.

**Requisito funcional:**
**RF-007 — O sistema deve disponibilizar templates e modelos de documentos acadêmicos em LaTeX.**

**Prioridade:** Alta.

---

### 3.8 Normas acadêmicas e ABNT

**Evidências:**
10 dos 14 participantes consideraram importante o conteúdo relacionado à formatação conforme normas acadêmicas/ABNT. 6 participantes apontaram a adequação às normas acadêmicas como dificuldade.

**Necessidade:**
Compreender como realizar a formatação acadêmica utilizando LaTeX.

**Requisito funcional:**
**RF-008 — O sistema deve disponibilizar conteúdos sobre a aplicação de normas acadêmicas e formatação de trabalhos utilizando LaTeX.**

**Prioridade:** Alta.

---

### 3.9 Identificação e correção de erros

**Evidências:**
8 dos 14 participantes apontaram a identificação e correção de erros como dificuldade. Esse também foi considerado um conteúdo importante por 10 participantes.

Nas respostas abertas, foram relatadas dificuldades relacionadas à compilação, depuração e compreensão dos erros encontrados durante o desenvolvimento dos documentos.

**Necessidade:**
Compreender erros comuns e obter orientação para solucioná-los.

**Requisito funcional:**
**RF-009 — O sistema deve disponibilizar orientações para identificação, interpretação e correção de erros comuns em LaTeX.**

**Prioridade:** Alta.

---

### 3.10 Instalação e configuração

**Evidências:**
7 dos 14 participantes indicaram instalação e configuração das ferramentas como dificuldade. Uma das respostas abertas também mencionou dificuldades relacionadas à configuração, instalação e execução local do LaTeX.

**Necessidade:**
Obter orientação para preparar o ambiente necessário para utilizar LaTeX.

**Requisito funcional:**
**RF-010 — O sistema deve disponibilizar orientações sobre instalação e configuração das ferramentas necessárias para utilização do LaTeX.**

**Prioridade:** Média.

---

### 3.11 Cópia dos exemplos de código

**Evidências:**
5 dos 14 participantes indicaram a possibilidade de copiar exemplos de código como recurso útil.

**Necessidade:**
Reutilizar exemplos apresentados pela plataforma durante a elaboração dos próprios documentos.

**Requisito funcional:**
**RF-011 — O sistema deve permitir que o usuário copie os trechos de código LaTeX apresentados nos conteúdos.**

**Prioridade:** Média.

---

### 3.12 Destaque de sintaxe

**Evidências:**
5 dos 14 participantes indicaram exemplos de código com destaque de sintaxe como recurso útil.

**Necessidade:**
Facilitar a leitura e compreensão visual dos exemplos de código.

**Requisito funcional:**
**RF-012 — O sistema deve apresentar exemplos de código LaTeX com destaque visual de sintaxe.**

**Prioridade:** Média.

---

## 4. Necessidades identificadas

A análise permite agrupar as evidências em necessidades principais:

1. **Centralização e localização de conteúdos;**
2. **Organização dos conteúdos de forma contextualizada;**
3. **Aprendizagem guiada por tutoriais;**
4. **Orientação prática por meio de roteiros;**
5. **Aprendizagem baseada em exemplos;**
6. **Compreensão da sintaxe e dos comandos;**
7. **Disponibilização de modelos prontos;**
8. **Orientação para normalização acadêmica e ABNT;**
9. **Auxílio na identificação e correção de erros;**
10. **Orientação para instalação e configuração do ambiente;**
11. **Reutilização de exemplos de código.**

---

## 5. Requisitos excluídos do escopo do MVP

Algumas funcionalidades apareceram nas respostas abertas, mas não possuem evidência quantitativa suficiente para serem incorporadas ao escopo do MVP.

### Pré-visualização ou compilação de código LaTeX

Uma resposta aberta mencionou explicitamente a necessidade de compreender os erros que surgem durante a compilação e outra indicou **pré-visualização em tempo real** como recurso desejável. Essas respostas constituem evidências qualitativas de participantes isolados.

**Decisão:** Essa funcionalidade foi excluída do escopo do MVP (ADR-0001). O foco da primeira versão é o ensino de LaTeX por meio de tutoriais, roteiros, exemplos comentados, explicações de comandos e templates/modelos. A funcionalidade permanece documentada como possibilidade de evolução futura.

### Funcionalidades não priorizadas neste momento

Embora alguns recursos tenham sido apresentados no questionário, eles não receberam evidências suficientes para serem considerados prioritários no MVP.

Entre eles estão:

* favoritos/salvar conteúdos;
* acompanhamento de progresso.

Esses recursos dependem de autenticação do usuário, que também foi excluída do escopo do MVP (ADR-0002). Podem permanecer como possibilidades para versões futuras, caso necessidade seja identificada durante os testes ou em novos levantamentos.
