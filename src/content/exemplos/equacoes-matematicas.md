---
titulo: "Exemplo: Equações Matemáticas"
descricao: "Exemplo de expressões matemáticas inline e equações numeradas."
tipo: "exemplo"
topico: "equacoes"
dificuldade: "basico"
tags: ["equacoes", "matematica", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Equações}

\subsection{Expressão inline}

A área do círculo é $A = \pi r^2$.

\subsection{Expressão em display}

A equação de Bhaskara:
\[
  x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\]

\subsection{Equação numerada}

\begin{equation}
  e^{i\pi} + 1 = 0
  \label{eq:euler}
\end{equation}

A Equação~\ref{eq:euler} é a identidade de Euler.

\end{document}
```

## Explicação dos comandos

- `$...$` — modo matemático inline
- `\[...\]` — modo matemático display (centralizado)
- `\begin{equation}` — equação numerada automaticamente
- `\frac{a}{b}` — fração
- `\sqrt{x}` — raiz quadrada
- `\pi` — símbolo pi
- `\label{}` — rótulo para referência

## Resultado esperado

PDF com expressão inline, equação display e equação numerada com referência.
