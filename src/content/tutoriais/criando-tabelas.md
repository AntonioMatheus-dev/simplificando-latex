---
titulo: "Criando Tabelas no LaTeX"
descricao: "Aprenda a criar tabelas simples e complexas com o pacote tabular."
tipo: "tutorial"
topico: "tabelas"
dificuldade: "basico"
etapa: "elementos"
tags: ["tabelas", "tabular", "linhas", "colunas"]
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de criar tabelas com diferentes formatos e alinhamentos.

## Pré-requisitos

- Conhecimento da estrutura básica de um documento LaTeX

## Introdução

Tabelas são usadas para organizar dados de forma clara. O LaTeX oferece o ambiente `tabular` para criação de tabelas profissionais.

## Passo 1 — Estrutura básica

```latex
\begin{tabular}{lcr}
  Coluna 1 & Coluna 2 & Coluna 3 \\
  Dado 1   & Dado 2   & Dado 3   \\
\end{tabular}
```

**Explicação:**
- `{lcr}` — alinhamento das colunas: left, center, right
- `&` — separador de colunas
- `\\` — quebra de linha

## Passo 2 — Adicionando linhas

```latex
\begin{tabular}{lcr}
  Nome   & Nota  & Status \\
  \hline
  Ana    & 8.5   & Aprovado \\
  Bruno  & 6.0   & Aprovado \\
  Carla  & 4.5   & Reprovado \\
\end{tabular}
```

`\hline` cria uma linha horizontal.

## Passo 3 — Tabelas com bordas

```latex
\begin{tabular}{|l|c|r|}
  \hline
  Nome   & Nota  & Status \\
  \hline
  Ana    & 8.5   & Aprovado \\
  \hline
\end{tabular}
```

`|` adiciona bordas verticais.

## Passo 4 — Mesclando colunas

```latex
\begin{tabular}{|l|c|c|}
  \hline
  \multicolumn{2}{|c|}{Nome} & Nota \\
  \hline
  Primeiro & Ana   & 8.5 \\
  Segundo  & Bruno & 6.0 \\
  \hline
\end{tabular}
```

## Passo 5 — Figura com tabela

Use o ambiente `table` para legenda e referência:

```latex
\begin{table}[h]
  \centering
  \caption{Notas dos alunos}
  \label{tab:notas}
  \begin{tabular}{lcc}
    \hline
    Aluno  & Nota  & Situação \\
    \hline
    Ana    & 8.5   & Aprovado \\
    Bruno  & 6.0   & Aprovado \\
    Carla  & 4.5   & Reprovado \\
    \hline
  \end{tabular}
\end{table}
```

Referência: `Tabela~\ref{tab:notas}`.

## Exemplo completo

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Notas da Turma}

A Tabela~\ref{tab:notas} apresenta as notas finais.

\begin{table}[h]
  \centering
  \caption{Notas finais da turma}
  \label{tab:notas}
  \begin{tabular}{|l|c|c|}
    \hline
    Aluno   & Nota & Situação  \\
    \hline
    Ana     & 8.5  & Aprovado  \\
    Bruno   & 6.0  & Aprovado  \\
    Carla   & 4.5  & Reprovado \\
    Daniel  & 7.0  & Aprovado  \\
    \hline
  \end{tabular}
\end{table}

\end{document}
```

## Resultado esperado

Um PDF com tabela formatada, legenda e referência no texto.

## Exercício prático

Crie uma tabela com:
- 3 colunas: Produto, Preço, Quantidade
- 4 linhas de dados
- Bordas em todas as linhas e colunas
- Legenda "Tabela de Produtos"
