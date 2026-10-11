---
titulo: "Seções e Capítulos"
descricao: "Aprenda a organizar seu documento com seções, subseções e capítulos hierárquicos."
tipo: "tutorial"
topico: "estrutura"
dificuldade: "basico"
etapa: "estruturacao"
tags: ["secoes", "capitulos", "hierarquia", "sumario"]
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de estruturar um documento com seções hierárquicas e gerar um sumário automático.

## Pré-requisitos

- Conhecimento da estrutura básica de um documento LaTeX

## Introdução

A organização do conteúdo em seções é fundamental para a legibilidade. O LaTeX oferece comandos que criam automaticamente numeração e sumário.

## Comandos de seção

| Comando | Nível | Usado em |
|---------|-------|----------|
| `\part{}` | -1 | Todos |
| `\chapter{}` | 0 | report, book |
| `\section{}` | 1 | Todos |
| `\subsection{}` | 2 | Todos |
| `\subsubsection{}` | 3 | Todos |
| `\paragraph{}` | 4 | Todos |

**Nota:** `\chapter` só funciona nos documentos `report` e `book`.

## Seções numeradas

```latex
\section{Introdução}
\subsection{Contextualização}
\subsection{Objetivos}
\section{Desenvolvimento}
```

## Seções sem numeração

Use `*` para seções sem numeração:

```latex
\section*{Agradecimentos}
```

## Sumário automático

Use `\tableofcontents` para gerar o sumário:

```latex
\tableofcontents
```

**Importante:** Compile duas vezes para que o sumário seja gerado corretamente.

## Exemplo completo

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\title{Trabalho Acadêmico}
\author{Nome do Autor}
\date{\today}
\maketitle

\tableofcontents

\section{Introdução}
Apresentação do tema.

\subsection{Contextualização}
Contexto do problema.

\subsection{Objetivos}
Objetivo geral e específicos.

\section{Desenvolvimento}
Análise e discussão.

\subsection{Método}
Metodologia utilizada.

\subsection{Resultados}
Resultados obtidos.

\section{Conclusão}
Considerações finais.

\end{document}
```

## Resultado esperado

Um PDF com sumário automático e seções hierárquicas numeradas.

## Exercício prático

Crie um documento `report` com:
- Capítulo 1: "Introdução"
- Capítulo 2: "Metodologia" com duas subseções
- Sumário automático
