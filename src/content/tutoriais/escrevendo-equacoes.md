---
titulo: "Escrevendo Equações Matemáticas"
descricao: "Aprenda a escrever equações matemáticas no LaTeX, desde expressões inline até equações numeradas."
tipo: "tutorial"
topico: "equacoes"
dificuldade: "basico"
etapa: "elementos"
tags: ["equacoes", "matematica", "inline", "display"]
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de escrever expressões matemáticas e equações no LaTeX.

## Pré-requisitos

- Conhecimento da estrutura básica de um documento LaTeX

## Introdução

O LaTeX é o padrão para documentos matemáticos. Ele permite escrever equações complexas com qualidade tipográfica profissional.

## Modo matemático

Para inserir matemática, use o modo matemático:

- **Inline:** `$expressão$` — dentro do texto
- **Display:** `\[expressão\]` — em linha separada

## Símbolos básicos

| Símbolo | Comando | Descrição |
|---------|---------|-----------|
| × | `\times` | Multiplicação |
| ÷ | `\div` | Divisão |
| ± | `\pm` | Mais ou menos |
| ≤ | `\leq` | Menor ou igual |
| ≥ | `\geq` | Maior ou igual |
| ≠ | `\neq` | Diferente |
| ∞ | `\infty` | Infinito |

## Frações

```latex
$\frac{a}{b}$
$\frac{x^2}{y+1}$
```

## Potências e índices

```latex
$x^2$          % potência
$x_{i}$        % índice
$x^{n+1}$      % potência composta
```

## Raiz quadrada

```latex
$\sqrt{x}$
$\sqrt[3]{x}$  % raiz cúbica
```

## Equações numeradas

```latex
\begin{equation}
  x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
  \label{eq:bhaskara}
\end{equation}
```

Referência: `Equação~\ref{eq:bhaskara}`.

## Sistemas de equações

```latex
\begin{cases}
  x + y = 10 \\
  x - y = 2
\end{cases}
```

## Exemplo completo

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Equações Matemáticas}

\subsection{Expressões inline}

A área do círculo é $A = \pi r^2$.

\subsection{Equação de Bhaskara}

A equação de segundo grau é resolvida por:
\[
  x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\]

\subsection{Equação numerada}

\begin{equation}
  e^{i\pi} + 1 = 0
  \label{eq:euler}
\end{equation}

A Equação~\ref{eq:euler} é conhecida como identidade de Euler.

\subsection{Sistema de equações}

\begin{equation}
  \begin{cases}
    2x + 3y = 12 \\
    x - y = 1
  \end{cases}
\end{equation}

\end{document}
```

## Resultado esperado

Um PDF com expressões inline, equações display e equações numeradas.

## Exercício prático

Crie um documento com:
- Uma expressão inline: "Se $a > 0$, então..."
- A fórmula de Bhaskara em display mode
- Uma equação numerada com a área do triângulo
- Uma referência a essa equação no texto
