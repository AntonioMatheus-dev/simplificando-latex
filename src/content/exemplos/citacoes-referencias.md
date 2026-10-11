---
titulo: "Exemplo: Citações e Referências"
descricao: "Exemplo de como inserir citações e gerar lista de referências bibliográficas."
tipo: "exemplo"
topico: "citacoes"
dificuldade: "basico"
tags: ["citacoes", "referencias", "bibliografia", "exemplo"]
---

## Código LaTeX

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Referências}

O LaTeX é usado amplamente na academia \cite{silva2020}.

Segundo \cite{lima2019}, a aprendizado vale a pena.

\begin{quote}
  ``A tipografia profissional é um dos pontos fortes do \LaTeX.''
\end{quote}

\bibliographystyle{plain}
\bibliography{referencias}

\end{document}
```

## Arquivo referencias.bib

```bibtex
@article{silva2020,
  author = {Silva, João e Santos, Maria},
  title = {Estudo sobre LaTeX},
  journal = {Revista Acadêmica},
  year = {2020},
  volume = {10},
  number = {2},
  pages = {1--15}
}

@book{lima2019,
  author = {Lima, Carlos},
  title = {Introdução ao LaTeX},
  publisher = {Editora Universitária},
  year = {2019},
  address = {São Paulo}
}
```

## Explicação dos comandos

- `\cite{chave}` — insere citação no texto
- `\bibliographystyle{plain}` — estilo da lista de referências
- `\bibliography{arquivo}` — arquivo .bib com as referências
- `@article`, `@book` — tipos de entrada bibliográfica

## Resultado esperado

PDF com citações no texto e lista de referências automática.
