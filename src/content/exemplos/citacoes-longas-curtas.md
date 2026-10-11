---
titulo: "Exemplo: Citações Longas e Curtas"
descricao: "Exemplo de diferentes tipos de citações no LaTeX."
tipo: "exemplo"
topico: "citacoes"
dificuldade: "basico"
tags: ["citacoes", "quote", "blockquote", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Citações}

\subsection{Citação curta (inline)}

Conforme \cite{silva2020}, o método é eficaz.

\subsection{Citação curta entre aspas}

O autor afirma que ``o resultado é significativo'' \cite{silva2020}.

\subsection{Citação longa (blockquote)}

\begin{quote}
  ``O LaTeX é uma ferramenta poderosa para documentos acadêmicos.
  Ele permite criar documentos profissionais com tipografia
  de alta qualidade.'' (SILVA, 2020)
\end{quote}

\subsection{Citação longa com recuo}

\begin{quote}
  \small
  ``A pesquisa demonstrou que o uso de ferramentas adequadas
  melhora significativamente a qualidade dos trabalhos acadêmicos.''
  (SILVA, 2020, p. 10)
\end{quote}

\bibliographystyle{plain}
\bibliography{referencias}

\end{document}
```

## Explicação dos comandos

- `\cite{chave}` — citação inline com autor
- `"..."\cite{chave}` — citação entre aspas
- `\begin{quote}...\end{quote}` — citação longa com recuo
- `\small` — reduz tamanho da fonte para citações longas

## Resultado esperado

PDF com diferentes formatos de citações.
