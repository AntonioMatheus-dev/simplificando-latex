---
titulo: "Formatação de Texto no LaTeX"
descricao: "Aprenda a formatar texto com negrito, itálico, sublinhado, tamanhos de fonte e outros estilos."
tipo: "tutorial"
topico: "formatacao"
dificuldade: "basico"
etapa: "formatacao"
tags: ["formatacao", "negrito", "italico", "fonte", "texto"]
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de aplicar diferentes formatações de texto em documentos LaTeX.

## Pré-requisitos

- Conhecimento da estrutura básica de um documento LaTeX

## Introdução

O LaTeX oferece várias opções de formatação de texto. Conhecer essas opções permite criar documentos mais claros e profissionais.

## Formatação básica

### Negrito

Use `\textbf{}` para texto em negrito:

```latex
\textbf{Este texto está em negrito.}
```

### Itálico

Use `\textit{}` para texto em itálico:

```latex
\textit{Este texto está em itálico.}
```

### Sublinhado

Use `\underline{}` para texto sublinhado:

```latex
\underline{Este texto está sublinhado.}
```

### Tamanho de fonte

```latex
{\tiny Texto pequeno}
{\small Texto pequeno}
{\normalsize Texto normal}
{\large Texto grande}
{\Large Texto maior}
{\LARGE Texto ainda maior}
{\huge Texto enorme}
```

## Combinações

Você pode combinar formatações:

```latex
\textbf{\textit{Negrito e itálico}}
```

## Exemplo completo

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Formatação de Texto}

\textbf{Negrito} — para ênfase forte.

\textit{Itálico} — para termos técnicos ou ênfase sutil.

\underline{Sublinhado} — uso moderado, geralmente para títulos.

\textbf{\textit{Negrito e itálico}} — combinação de estilos.

{\large Texto em tamanho maior} para destaque.

\end{document}
```

## Resultado esperado

Um PDF com diferentes estilos de texto formatados.

## Exercício prático

Crie um documento com:
- Um parágrafo com palavra em negrito
- Uma frase inteira em itálico
- Uma palavra sublinhada
- Uma frase em tamanho grande
