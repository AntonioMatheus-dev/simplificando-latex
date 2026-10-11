---
titulo: "Documento Simples"
descricao: "Estrutura básica de um documento LaTeX pronto para uso."
tipo: "exemplo"
topico: "estrutura"
dificuldade: "basico"
tags: ["documento-basico", "estrutura", "primeiro-documento"]
---

## Código

```latex
\documentclass{article}
\usepackage[utf8]{inputenc}

\title{Meu Documento}
\author{Seu Nome}
\date{\today}

\begin{document}
\maketitle

Este é o conteúdo do meu primeiro documento LaTeX.

\section{Primeira Seção}
Aqui começa a primeira seção do documento.

\subsection{Subseção}
Esta é uma subseção dentro da primeira seção.

\end{document}
```

## Explicação dos comandos

- `\documentclass{article}`: Define o tipo de documento como artigo
- `\usepackage[utf8]{inputenc}`: Permite uso de acentos e caracteres especiais
- `\title{}`: Define o título do documento
- `\author{}`: Define o autor do documento
- `\date{\today}`: Define a data como a data atual
- `\begin{document}`: Início do corpo do documento
- `\maketitle`: Gera o título com base nos metadados
- `\section{}`: Cria uma seção numerada
- `\subsection{}`: Cria uma subseção dentro de uma seção
- `\end{document}`: Fim do corpo do documento
