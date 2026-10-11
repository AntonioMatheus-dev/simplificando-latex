---
titulo: "Introdução ao LaTeX"
descricao: "Conheça os conceitos básicos do LaTeX e como começar seu primeiro documento."
tipo: "tutorial"
topico: "estrutura"
dificuldade: "basico"
etapa: "iniciacao"
tags: ["basico", "primeiro-documento", "setup"]
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de criar um documento LaTeX básico e compreender sua estrutura fundamental.

## Pré-requisitos

- LaTeX instalado (ver guia de instalação)
- Editor de texto configurado

## Conteúdo

### Estrutura básica de um documento LaTeX

Todo documento LaTeX possui uma estrutura padrão:

```latex
\documentclass{article}
\usepackage[utf8]{inputenc}

\title{Meu Documento}
\author{Seu Nome}
\date{\today}

\begin{document}
\maketitle

Conteúdo do documento aqui.

\end{document}
```

### Explicação dos comandos

- `\documentclass{article}`: define a classe do documento
- `\usepackage[utf8]{inputenc}`: configura codificação de caracteres
- `\title{}`, `\author{}`, `\date{}`: metadados do documento
- `\begin{document}` e `\end{document}`: delimitam o corpo do documento
- `\maketitle`: gera o título baseado nos metadados

## Exercícios

1. Crie um documento com seu nome e título
2. Adicione um parágrafo de texto
3. Compile e verifique o resultado
