---
titulo: "Criando um artigo científico"
descricao: "Passo a passo para criar um artigo acadêmico bem estruturado com LaTeX."
tipo: "roteiro"
topico: "estrutura"
dificuldade: "basico"
etapa: "estruturacao"
tipoTrabalho: "artigo"
tags: ["artigo", "artigo-cientifico", "estrutura"]
---

## Pré-requisitos

- LaTeX instalado e funcionando
- Conhecimento básico de estrutura de documentos

## Sequência de tarefas

### 1. Configurar a classe do documento

```latex
\documentclass[12pt,a4paper]{article}
```

### 2. Adicionar pacotes necessários

```latex
\usepackage[utf8]{inputenc}
\usepackage[portuguese]{babel}
\usepackage{graphicx}
```

### 3. Definir metadados

```latex
\title{Título do Artigo}
\author{Autor 1\and Autor 2}
\date{\today}
```

### 4. Estruturar o conteúdo

```latex
\begin{document}
\maketitle

\begin{abstract}
Resumo do artigo aqui.
\end{abstract}

\section{Introdução}
Conteúdo da introdução.

\section{Metodologia}
Conteúdo da metodologia.

\section{Resultados}
Conteúdo dos resultados.

\section{Conclusão}
Conteúdo da conclusão.

\bibliographystyle{plain}
\bibliography{referencias}

\end{document}
```

## Checklist

- [ ] Classe do documento configurada
- [ ] Pacotes necessários adicionados
- [ ] Metadados preenchidos
- [ ] Seções estruturadas
- [ ] Resumo incluído
- [ ] Referências configuradas

## Resultado esperado

Um artigo científico com estrutura completa e formatação adequada.
