---
titulo: "Exemplo: Imagens e Legendas"
descricao: "Exemplo de como inserir imagens com legendas e referências."
tipo: "exemplo"
topico: "imagens"
dificuldade: "basico"
tags: ["imagens", "figures", "graphicx", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{graphicx}

\begin{document}

\section{Imagens}

Conforme mostrado na Figura~\ref{fig:exemplo}, temos um gráfico.

\begin{figure}[h]
  \centering
  \includegraphics[width=0.6\textwidth]{imagens/grafico.png}
  \caption{Gráfico de exemplo}
  \label{fig:exemplo}
\end{figure}

A Figura~\ref{fig:exemplo} ilustra os dados coletados.

\end{document}
```

## Explicação dos comandos

- `\usepackage{graphicx}` — pacote para imagens
- `\includegraphics[width=0.6\textwidth]{}` — inclui imagem com largura de 60%
- `\begin{figure}[h]` — ambiente figura com posicionamento "here"
- `\centering` — centraliza a imagem
- `\caption{}` — legenda da figura
- `\label{fig:exemplo}` — rótulo para referência
- `Figura~\ref{fig:exemplo}` — referência no texto

## Resultado esperado

PDF com imagem centralizada, legenda e referência no parágrafo.
