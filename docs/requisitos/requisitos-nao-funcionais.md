# Requisitos Não Funcionais

Os requisitos não funcionais definem características de qualidade, restrições e condições relacionadas ao funcionamento da plataforma. Diferentemente dos requisitos funcionais, que descrevem as funcionalidades oferecidas pelo sistema, os requisitos não funcionais estabelecem aspectos como usabilidade, compatibilidade, desempenho, acessibilidade e manutenibilidade.

Os requisitos apresentados nesta seção foram definidos a partir das evidências obtidas no questionário inicial e de decisões técnicas necessárias ao desenvolvimento da plataforma. A distinção entre essas origens é mantida para evitar atribuir ao questionário informações que não foram diretamente investigadas.

## RNF-001 — Interface responsiva

**Descrição:** A plataforma deve possuir uma interface responsiva, adaptando sua apresentação a diferentes tamanhos de tela, com prioridade de experiência de uso para computadores e notebooks.

**Categoria:** Usabilidade / Responsividade
**Prioridade:** Alta
**Origem:** Questionário inicial + decisão técnica

**Critério de verificação:** A plataforma deve apresentar seus principais conteúdos e funcionalidades sem perda significativa de legibilidade ou navegação em diferentes tamanhos de tela.

---

## RNF-002 — Simplicidade e intuitividade

**Descrição:** A plataforma deve apresentar uma interface simples e intuitiva, permitindo que estudantes encontrem e compreendam os conteúdos disponibilizados sem complexidade desnecessária.

**Categoria:** Usabilidade
**Prioridade:** Alta
**Origem:** Questionário inicial

**Critério de verificação:** Usuários devem conseguir localizar conteúdos e navegar entre as principais áreas da plataforma durante os testes de uso.

---

## RNF-003 — Organização e consistência da interface

**Descrição:** A plataforma deve apresentar os conteúdos de maneira clara, organizada e consistente, mantendo padrões de navegação, estrutura e apresentação entre suas páginas.

**Categoria:** Usabilidade
**Prioridade:** Alta
**Origem:** Questionário inicial

**Critério de verificação:** As páginas devem manter padrões consistentes de navegação, organização dos conteúdos, títulos, elementos de interface e apresentação visual.

---

## RNF-004 — Desempenho

**Descrição:** A plataforma deve apresentar tempo de carregamento adequado, evitando atrasos desnecessários durante a navegação e acesso aos conteúdos.

**Categoria:** Desempenho
**Prioridade:** Média
**Origem:** Decisão técnica

**Critério de verificação:** As páginas principais devem carregar e apresentar seu conteúdo sem atrasos perceptíveis que prejudiquem a navegação durante os testes.

---

## RNF-005 — Compatibilidade com navegadores

**Descrição:** A plataforma deve funcionar corretamente nos principais navegadores modernos utilizados em computadores e notebooks.

**Categoria:** Compatibilidade
**Prioridade:** Alta
**Origem:** Decisão técnica

**Critério de verificação:** As principais páginas e funcionalidades devem apresentar comportamento consistente nos navegadores definidos para os testes do projeto.

---

## RNF-006 — Compatibilidade com padrões Web

**Descrição:** A plataforma deve utilizar tecnologias Web de acordo com padrões atuais, buscando garantir compatibilidade e funcionamento adequado nos ambientes suportados.

**Categoria:** Compatibilidade
**Prioridade:** Média
**Origem:** Decisão técnica

**Critério de verificação:** O sistema deve utilizar recursos Web compatíveis com os navegadores definidos como alvo do projeto.

---

## RNF-007 — Manutenibilidade

**Descrição:** O código-fonte da plataforma deve ser organizado de forma modular e estruturada, facilitando sua compreensão, manutenção e evolução.

**Categoria:** Manutenibilidade
**Prioridade:** Alta
**Origem:** Decisão técnica

**Critério de verificação:** Os componentes, páginas, estilos e conteúdos devem estar organizados de maneira que alterações e inclusões possam ser realizadas sem modificações desnecessárias em partes não relacionadas do sistema.

---

## RNF-008 — Acessibilidade

**Descrição:** A plataforma deve adotar práticas de acessibilidade na apresentação e organização de seus conteúdos e elementos de interface.

**Categoria:** Acessibilidade
**Prioridade:** Alta
**Origem:** Decisão técnica

**Critério de verificação:** A interface deve utilizar estrutura semântica adequada, textos alternativos quando necessários, elementos identificáveis e condições adequadas de leitura e navegação.

---

## RNF-009 — Legibilidade dos conteúdos

**Descrição:** A plataforma deve apresentar textos, exemplos de código LaTeX e demais conteúdos de maneira legível e visualmente organizada.

**Categoria:** Usabilidade
**Prioridade:** Alta
**Origem:** Questionário inicial + decisão técnica

**Critério de verificação:** Os conteúdos devem permanecer legíveis durante a navegação, incluindo explicações textuais, exemplos de código e demais materiais didáticos.

---

## RNF-010 — Evolutividade

**Descrição:** A estrutura da plataforma deve permitir a inclusão de novos tutoriais, roteiros, exemplos e modelos sem exigir alterações significativas na estrutura existente.

**Categoria:** Manutenibilidade / Evolutividade
**Prioridade:** Média
**Origem:** Decisão técnica

**Critério de verificação:** Deve ser possível adicionar novos conteúdos seguindo a estrutura estabelecida sem necessidade de modificar componentes não relacionados ao conteúdo incluído.

---

## Observação sobre a origem dos requisitos

Os requisitos RNF-001, RNF-002, RNF-003 e RNF-009 possuem relação direta com as necessidades identificadas no levantamento inicial. Os demais foram definidos como requisitos técnicos e de qualidade necessários para orientar o desenvolvimento da plataforma.

A avaliação de usabilidade realizada posteriormente por meio do **System Usability Scale (SUS)** será utilizada como instrumento de validação da percepção de usabilidade da plataforma, não sendo considerada, por si só, um requisito não funcional.
