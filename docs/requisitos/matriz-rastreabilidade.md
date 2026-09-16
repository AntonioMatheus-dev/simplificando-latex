# Matriz de Rastreabilidade de Requisitos

A matriz de rastreabilidade tem como objetivo relacionar as evidências obtidas no levantamento inicial com as necessidades identificadas, os requisitos do sistema e, posteriormente, suas respectivas implementações e testes.

Essa relação permite acompanhar a origem dos requisitos e verificar se as necessidades identificadas durante a etapa de levantamento foram contempladas durante o desenvolvimento da plataforma.

## 1. Rastreabilidade dos requisitos funcionais

| Evidência                                                                                                                                              | Necessidade identificada                                                            | Requisito                                          | Prioridade   | Implementação | Teste     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | -------------------------------------------------- | ------------ | ------------- | --------- |
| Participantes indicaram o Google e a IA como principais formas de buscar ajuda e apontaram dificuldade em encontrar materiais adequados.               | Facilitar a localização dos conteúdos da plataforma.                                | **RF01 — Pesquisa de conteúdos**                   | Alta         | A definir     | A definir |
| Participantes demonstraram preferência por organização por tipo de trabalho acadêmico e por assunto/tópico.                                            | Organizar os conteúdos de maneira que facilite sua localização.                     | **RF02 — Organização dos conteúdos**               | Alta         | A definir     | A definir |
| Tutoriais passo a passo foram apontados como um dos formatos mais úteis.                                                                               | Oferecer orientação progressiva para realização das tarefas.                        | **RF03 — Tutoriais passo a passo**                 | Alta         | A definir     | A definir |
| Roteiros práticos foram apontados como recurso útil, além da preferência por conteúdos relacionados a tarefas acadêmicas.                              | Orientar o usuário na realização de tarefas específicas.                            | **RF04 — Roteiros práticos**                       | Alta         | A definir     | A definir |
| Exemplos de código comentados foram um dos formatos mais escolhidos.                                                                                   | Demonstrar a aplicação prática dos comandos LaTeX.                                  | **RF05 — Exemplos de código comentados**           | Alta         | A definir     | A definir |
| Participantes apontaram dificuldades com comandos e sintaxe e indicaram interesse em explicações dos comandos utilizados.                              | Facilitar a compreensão da sintaxe e dos comandos.                                  | **RF06 — Explicação dos comandos**                 | Alta         | A definir     | A definir |
| A dificuldade para encontrar modelos prontos apareceu entre os principais problemas relatados; templates também foram um dos formatos mais escolhidos. | Disponibilizar modelos que possam servir como ponto de partida.                     | **RF07 — Templates/modelos**                       | Alta         | A definir     | A definir |
| A adequação às normas acadêmicas/ABNT foi apontada como dificuldade e como conteúdo importante.                                                        | Auxiliar o estudante na normalização de trabalhos acadêmicos.                       | **RF08 — Conteúdos sobre normas acadêmicas**       | Alta         | A definir     | A definir |
| Identificação e correção de erros foi uma das principais dificuldades relatadas.                                                                       | Auxiliar o usuário a compreender e solucionar erros durante o uso do LaTeX.         | **RF09 — Orientação sobre erros**                  | Alta         | A definir     | A definir |
| Instalação e configuração das ferramentas apareceu entre as principais dificuldades.                                                                   | Orientar o usuário no início da utilização do LaTeX.                                | **RF10 — Orientação de instalação e configuração** | Média        | A definir     | A definir |
| A possibilidade de copiar exemplos de código foi apontada como recurso útil.                                                                           | Facilitar o reaproveitamento dos exemplos apresentados.                             | **RF11 — Cópia de código**                         | Média        | A definir     | A definir |
| O destaque de sintaxe foi apontado como recurso útil.                                                                                                  | Melhorar a leitura e compreensão visual dos exemplos de código.                     | **RF12 — Destaque de sintaxe**                     | Média        | A definir     | A definir |
| Um participante sugeriu pré-visualização em tempo real.                                                                                                | Investigar a necessidade de visualizar o resultado do código durante o aprendizado. | **RF13 — Pré-visualização/execução de LaTeX**      | Fora do escopo (ADR-0001) | — | — |

## 2. Rastreabilidade dos requisitos não funcionais

| Evidência                                                                                                     | Necessidade identificada                                                                                                                        | Requisito                                           | Prioridade | Implementação | Teste     |
| ------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ---------- | ------------- | --------- |
| A maioria dos participantes indicou computador/notebook como dispositivo utilizado para acessar a plataforma. | Garantir boa experiência de uso no principal dispositivo utilizado pelos participantes, sem restringir a plataforma a um único tamanho de tela. | **RNF01 — Interface responsiva**                    | Alta       | A definir     | A definir |
| Os participantes destacaram a necessidade de facilidade de compreensão e de conteúdos simples e claros.       | Reduzir a complexidade da experiência de aprendizagem.                                                                                          | **RNF02 — Simplicidade e intuitividade**            | Alta       | A definir     | A definir |
| Os participantes relataram a necessidade de conteúdos organizados e exemplos claros.                          | Manter uma apresentação consistente para facilitar a navegação e compreensão.                                                                   | **RNF03 — Organização e consistência da interface** | Alta       | A definir     | A definir |
| Não houve pergunta específica sobre desempenho no questionário.                                               | Garantir uma experiência de navegação adequada.                                                                                                 | **RNF04 — Desempenho**                              | Média      | A definir     | A definir |
| O público pesquisado utiliza predominantemente computadores/notebooks.                                        | Garantir funcionamento adequado nos ambientes de acesso previstos.                                                                              | **RNF05 — Compatibilidade com navegadores**         | Alta       | A definir     | A definir |
| Não houve pergunta específica sobre padrões Web no questionário.                                              | Garantir compatibilidade técnica da aplicação.                                                                                                  | **RNF06 — Compatibilidade com padrões Web**         | Média      | A definir     | A definir |
| A plataforma deverá receber novos conteúdos e funcionalidades ao longo do desenvolvimento.                    | Facilitar manutenção e alterações futuras.                                                                                                      | **RNF07 — Manutenibilidade**                        | Alta       | A definir     | A definir |
| Não houve pergunta específica sobre acessibilidade no questionário.                                           | Adotar boas práticas de acessibilidade durante o desenvolvimento da interface.                                                                  | **RNF08 — Acessibilidade**                          | Alta       | A definir     | A definir |
| Participantes apontaram facilidade de compreensão e interesse em exemplos claros e explicações simples.       | Garantir que textos e códigos sejam apresentados de forma compreensível.                                                                        | **RNF09 — Legibilidade dos conteúdos**              | Alta       | A definir     | A definir |
| A plataforma deverá receber novos tutoriais, roteiros, exemplos e modelos.                                    | Permitir crescimento do conteúdo sem alterações estruturais desnecessárias.                                                                     | **RNF10 — Evolutividade**                           | Média      | A definir     | A definir |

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

O **RF13 — Pré-visualização/execução de LaTeX** foi excluído do escopo do MVP conforme decisão registrada em **ADR-0001**. A sugestão apareceu em uma resposta aberta, porém uma única manifestação não é suficiente, isoladamente, para determinar que esse recurso faça parte do escopo obrigatório da primeira versão da plataforma.

A funcionalidade permanece documentada como possibilidade de evolução futura no `requisitos-funcionais.md` (seção "Evolução futura").

## 5. Atualização da matriz durante o desenvolvimento

A matriz deve ser atualizada ao longo do projeto. Após a definição dos tickets, a coluna **Implementação** deverá indicar o componente, página ou módulo responsável pelo requisito.

Após a criação dos testes, a coluna **Teste** deverá indicar o teste ou procedimento utilizado para verificar seu atendimento.

O fluxo esperado de rastreabilidade é:

**Evidência → Necessidade → Requisito → Ticket → Implementação → Teste → Validação**

Essa estrutura permite verificar não apenas se uma funcionalidade foi desenvolvida, mas também se sua implementação está relacionada a uma necessidade identificada durante a pesquisa.
