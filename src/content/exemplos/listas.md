---
titulo: "Exemplo: Listas"
descricao: "Exemplo de listas ordenadas, não ordenadas e de descrição."
tipo: "exemplo"
topico: "estrutura"
dificuldade: "basico"
tags: ["listas", "itemize", "enumerate", "description", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Listas}

\subsection{Lista não ordenada}

\begin{itemize}
  \item Primeiro item
  \item Segundo item
  \item Terceiro item
\end{itemize}

\subsection{Lista ordenada}

\begin{enumerate}
  \item Primeiro passo
  \item Segundo passo
  \item Terceiro passo
\end{enumerate}

\subsection{Lista de descrição}

\begin{description}
  \item[LaTeX] Sistema de tipografia profissional.
  \item[PDF] Formato de documento portátil.
  \item[Editor] Programa para escrever código.
\end{description}

\end{document}
```

## Explicação dos comandos

- `\begin{itemize}` — lista com marcadores (bolinhas)
- `\begin{enumerate}` — lista numerada
- `\begin{description}` — lista com termo e descrição
- `\item` — cada elemento da lista

## Resultado esperado

PDF com três tipos de listas formatadas.
