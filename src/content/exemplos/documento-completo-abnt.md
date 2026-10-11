---
titulo: "Exemplo: Documento Completo com ABNT"
descricao: "Exemplo de um trabalho acadêmico formatado conforme normas ABNT."
tipo: "exemplo"
topico: "normas-abnt"
dificuldade: "intermediario"
tipoTrabalho: "tcc"
tags: ["abnt", "normas", "trabalho-academico", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{report}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{times}
\usepackage{geometry}
\usepackage{setspace}
\usepackage{indentfirst}
\usepackage{graphicx}
\usepackage{hyperref}

\geometry{
  left=3cm,
  right=2cm,
  top=3cm,
  bottom=2cm
}

\onehalfspacing
\setlength{\parindent}{1.25cm}

\begin{document}

\begin{titlepage}
  \centering
  \vspace*{2cm}
  {\Large Universidade Exemplo}\\[2cm]
  {\LARGE\bfseries Título do Trabalho}\\[3cm]
  {\large Nome do Autor}\\[4cm]
  {\large Cidade -- UF}\\[0.5cm]
  {\large \the\year}
\end{titlepage}

\chapter*{Resumo}
\addcontentsline{toc}{chapter}{Resumo}

Resumo do trabalho aqui. O resumo deve conter entre 150 e 250 palavras.

\tableofcontents

\chapter{Introdução}

\section{Contextualização}
Contexto do tema.

\section{Objetivos}
Objetivo geral e específicos.

\chapter{Desenvolvimento}

\section{Método}
Metodologia utilizada.

\section{Resultados}
Resultados obtidos.

\chapter{Conclusão}

Considerações finais.

\bibliographystyle{abntex2-alf}
\bibliography{referencias}

\end{document}
```

## Explicação dos comandos principais

- `\documentclass[12pt,a4paper]{report}` — tipo report para capítulos
- `\geometry{...}` — margens ABNT (3cm/2cm/3cm/2cm)
- `\onehalfspacing` — espaçamento 1.5
- `\setlength{\parindent}{1.25cm}` — recuo de parágrafo
- `\begin{titlepage}` — página de título separada
- `\chapter*{}` — capítulo sem numeração
- `\addcontentsline{toc}{chapter}{...}` — adiciona ao sumário

## Resultado esperado

PDF formatado conforme ABNT com capa, resumo, sumário e capítulos.
