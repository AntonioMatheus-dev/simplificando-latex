---
titulo: "Citações e Referências Bibliográficas"
descricao: "Aprenda a inserir citações e gerar referências bibliográficas no LaTeX."
tipo: "tutorial"
topico: "citacoes"
dificuldade: "basico"
etapa: "citacoes-referencias"
tags: ["citacoes", "referencias", "bibliografia", "cite"]
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de inserir citações e criar uma lista de referências bibliográficas.

## Pré-requisitos

- Conhecimento da estrutura básica de um documento LaTeX

## Introdução

Citações e referências são parte fundamental de trabalhos acadêmicos. O LaTeX gerencia referências de forma automática e profissional.

## Citações inline

Use `\cite{}` para citar no texto:

```latex
De acordo com \cite{silva2020}, a pesquisa demonstra...
```

## Referências com bibliography

A forma mais simples:

```latex
\bibliographystyle{plain}
\bibliography{referencias}
```

O arquivo `referencias.bib` deve estar no mesmo diretório.

## Criando o arquivo .bib

Crie `referencias.bib`:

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

## Tipos de entrada

| Tipo | Uso |
|------|-----|
| `@article` | Artigos de periódicos |
| `@book` | Livros |
| `@inproceedings` | Anais de conferências |
| `@mastersthesis` | Dissertações |
| `@phdthesis` | Teses |

## Citação longa (blockquote)

```latex
\begin{quote}
  ``O LaTeX é uma ferramenta poderosa para documentos acadêmicos.''
\end{quote}
```

## Exemplo completo

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}

\begin{document}

\section{Introdução}

O LaTeX é amplamente utilizado na academia \cite{silva2020}.

Segundo \cite{lima2019}, a curva de aprendizado vale a pena.

\begin{quote}
  ``A tipografia profissional é um dos pontos fortes do LaTeX.''
\end{quote}

\bibliographystyle{plain}
\bibliography{referencias}

\end{document}
```

## Resultado esperado

Um PDF com citações no texto e lista de referências automática.

## Exercício prático

Crie um documento com:
- Duas referências diferentes (artigo e livro)
- Pelo menos duas citações no texto
- Lista de referências gerada automaticamente
