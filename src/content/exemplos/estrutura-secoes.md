---
titulo: "Exemplo: Estrutura de Documento com Seções"
descricao: "Exemplo completo de documento LaTeX com diferentes níveis de seções e sumário."
tipo: "exemplo"
topico: "estrutura"
dificuldade: "basico"
tags: ["secoes", "sumario", "estrutura", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\title{Exemplo de Estrutura}
\author{Autor Exemplo}
\date{\today}
\maketitle

\tableofcontents

\section{Introdução}
Primeira seção do documento.

\subsection{Contextualização}
Primeira subseção.

\subsection{Objetivos}
Segunda subseção.

\section{Desenvolvimento}
Segunda seção principal.

\subsubsection{Método}
Subseção de terceiro nível.

\subsubsection{Resultados}
Outra subseção de terceiro nível.

\section{Conclusão}
Seção final.

\end{document}
```

## Explicação dos comandos

- `\documentclass[12pt,a4paper]{article}` — define tipo, tamanho e formato
- `\tableofcontents` — gera sumário automático
- `\section{}` — cria seção de primeiro nível (numerada)
- `\subsection{}` — cria subseção (segundo nível)
- `\subsubsection{}` — cria sub-subseção (terceiro nível)

## Resultado esperado

PDF com sumário automático e seções hierárquicas numeradas.

## Variação com report

Troque `article` por `report` para usar `\chapter{}` como nível principal.
