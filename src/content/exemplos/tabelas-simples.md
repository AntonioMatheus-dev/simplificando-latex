---
titulo: "Exemplo: Tabelas Simples"
descricao: "Exemplo de criação de tabelas com diferentes formatos."
tipo: "exemplo"
topico: "tabelas"
dificuldade: "basico"
tags: ["tabelas", "tabular", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Tabelas}

\begin{table}[h]
  \centering
  \caption{Notas dos alunos}
  \label{tab:notas}
  \begin{tabular}{|l|c|c|}
    \hline
    Aluno   & Nota  & Situação  \\
    \hline
    Ana     & 8.5   & Aprovado  \\
    Bruno   & 6.0   & Aprovado  \\
    Carla   & 4.5   & Reprovado \\
    \hline
  \end{tabular}
\end{table}

A Tabela~\ref{tab:notas} mostra os resultados.

\end{document}
```

## Explicação dos comandos

- `\begin{table}[h]` — ambiente tabela com posicionamento
- `\begin{tabular}{|l|c|c|}` — tabela com 3 colunas (esquerda, centro, direita) e bordas
- `|` — borda vertical
- `\hline` — linha horizontal
- `&` — separador de colunas
- `\\` — quebra de linha

## Resultado esperado

PDF com tabela formatada, legenda e referência.
