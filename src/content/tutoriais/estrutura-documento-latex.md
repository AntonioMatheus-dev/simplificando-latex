---
titulo: "Estrutura Básica de um Documento LaTeX"
descricao: "Aprenda a estrutura fundamental de um documento LaTeX, desde a declaração do tipo de documento até o fechamento."
tipo: "tutorial"
topico: "estrutura"
dificuldade: "basico"
etapa: "iniciacao"
tags: ["estrutura", "documentclass", "preambulo", "begin", "end"]
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de criar um documento LaTeX com a estrutura correta, incluindo preâmbulo e corpo do documento.

## Pré-requisitos

- LaTeX instalado (veja o Guia de Instalação)
- Um editor LaTeX (Bloco de Notas, TeXstudio, VS Code, etc.)

## Introdução

Todo documento LaTeX possui uma estrutura padrão com duas partes principais: o **preâmbulo** (configurações) e o **corpo** (conteúdo). Entender essa estrutura é o primeiro passo para usar o LaTeX com eficiência.

## Passo 1 — Criando o arquivo

1. Crie um novo arquivo `.tex` (ex: `documento.tex`)
2. Abra no editor de sua escolha

## Passo 2 — Declarando o tipo de documento

A primeira linha sempre declara o tipo de documento:

```latex
\documentclass[12pt,a4paper]{article}
```

**Explicação dos comandos:**
- `\documentclass` — declara o tipo de documento
- `[12pt,a4paper]` — opções: tamanho da fonte e formato do papel
- `{article}` — tipo de documento (article, report, book)

## Passo 3 — O preâmbulo

Após `\documentclass`, inclua os pacotes necessários:

```latex
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{babel}
\usepackage{graphicx}
```

**Explicação:**
- `\usepackage` — carrega pacotes que adicionam funcionalidades
- `inputenc` com `utf8` — permite acentos e caracteres especiais
- `fontenc` — configura a codificação de fontes
- `babel` — suporte a idiomas (português)
- `graphicx` — permite incluir imagens

## Passo 4 — O corpo do documento

Todo o conteúdo vai entre `\begin{document}` e `\end{document}`:

```latex
\begin{document}

\title{Meu Documento}
\author{Meu Nome}
\date{\today}
\maketitle

\section{Introdução}
Este é o conteúdo do meu documento.

\end{document}
```

**Explicação:**
- `\begin{document}` — início do conteúdo
- `\title`, `\author`, `\date` — metadados do documento
- `\maketitle` — gera o título com os metadados
- `\section{...}` — cria uma seção
- `\end{document}` — fim do conteúdo (tudo após isso é ignorado)

## Passo 5 — Compilando

No Prompt de Comando:

```bash
pdflatex documento.tex
```

O arquivo `documento.pdf` será gerado.

## Documento completo

```latex
\documentclass[12pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{babel}

\begin{document}

\title{Meu Primeiro Documento}
\author{Seu Nome}
\date{\today}
\maketitle

\section{Introdução}
Bem-vindo ao mundo do \LaTeX!

\section{Desenvolvimento}
Este documento demonstra a estrutura básica.

\section{Conclusão}
Você já sabe criar um documento básico.

\end{document}
```

## Resultado esperado

Um PDF com título, autor, data e três seções de conteúdo.

## Exercício prático

Crie um documento com:
- Tipo `report` em vez de `article`
- Título "Meu Primeiro Relatório"
- Duas seções: "Objetivo" e "Resultado"
