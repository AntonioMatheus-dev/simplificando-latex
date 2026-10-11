---
titulo: "Inserindo Imagens no LaTeX"
descricao: "Aprenda a incluir imagens em seus documentos LaTeX com o pacote graphicx."
tipo: "tutorial"
topico: "imagens"
dificuldade: "basico"
etapa: "elementos"
tags: ["imagens", "figures", "graphicx", "incluir"]
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de inserir imagens com legendas, referências e posicionamento adequado.

## Pré-requisitos

- Conhecimento da estrutura básica de um documento LaTeX
- Imagem para teste (formato PNG ou JPG)

## Introdução

Imagens são essenciais para ilustrar conceitos e dados. O LaTeX usa o pacote `graphicx` para incluir imagens de forma profissional.

## Passo 1 — Configurando o pacote

No preâmbulo:

```latex
\usepackage{graphicx}
```

## Passo 2 — Organizando os arquivos

Crie uma pasta `imagens/` no mesmo diretório do documento `.tex`. Coloque suas imagens nessa pasta.

## Passo 3 — Incluindo uma imagem

```latex
\includegraphics{imagens/foto.png}
```

## Passo 4 — Controlando o tamanho

```latex
\includegraphics[width=0.8\textwidth]{imagens/foto.png}
\includegraphics[height=5cm]{imagens/foto.png}
\includegraphics[width=10cm]{imagens/foto.png}
```

## Passo 5 — Figuras com legenda

Use o ambiente `figure`:

```latex
\begin{figure}[h]
  \centering
  \includegraphics[width=0.6\textwidth]{imagens/grafico.png}
  \caption{Gráfico de resultados}
  \label{fig:grafico}
\end{figure}
```

**Explicação:**
- `[h]` — posicionamento: aqui (here)
- `\centering` — centraliza a imagem
- `\caption{}` — legenda da figura
- `\label{}`} — rótulo para referenciar no texto

## Referenciando a figura no texto

```latex
Conforme mostrado na Figura~\ref{fig:grafico}, os resultados...
```

## Formatos aceitos

PDF aceita os formatos:
- PNG (recomendado para gráficos)
- JPG (recomendado para fotos)
- PDF (recomendado para figuras vetoriais)

## Exemplo completo

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{graphicx}

\begin{document}

\section{Resultados}

A Figura~\ref{fig:exemplo} apresenta os dados coletados.

\begin{figure}[h]
  \centering
  \includegraphics[width=0.7\textwidth]{imagens/grafico.png}
  \caption{Gráfico dos resultados obtidos}
  \label{fig:exemplo}
\end{figure}

Como visto na Figura~\ref{fig:exemplo}, houve crescimento.

\end{document}
```

## Resultado esperado

Um PDF com imagem centralizada, legenda e referência no texto.

## Exercício prático

Crie um documento com:
- Uma imagem com largura de 50% do texto
- Legenda "Figura 1: Minha Imagem"
- Uma referência a essa figura no parágrafo anterior
