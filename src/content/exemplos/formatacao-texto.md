---
titulo: "Exemplo: Formatação de Texto"
descricao: "Exemplo de diferentes formatações de texto: negrito, itálico, sublinhado e tamanhos."
tipo: "exemplo"
topico: "formatacao"
dificuldade: "basico"
tags: ["formatacao", "negrito", "italico", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Formatação de Texto}

\textbf{Texto em negrito.}

\textit{Texto em itálico.}

\underline{Texto sublinhado.}

\textbf{\textit{Negrito e itálico combinados.}}

{\large Texto em tamanho maior.}

{\small Texto em tamanho menor.}

\end{document}
```

## Explicação dos comandos

- `\textbf{}` — **bold** (negrito)
- `\textit{}` — *italics* (itálico)
- `\underline{}` — sublinhado
- `{\large}` — aumenta tamanho da fonte
- `{\small}` — diminui tamanho da fonte

## Resultado esperado

PDF com diferentes estilos de texto formatados.
