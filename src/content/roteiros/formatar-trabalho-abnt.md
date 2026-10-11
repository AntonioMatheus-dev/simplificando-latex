---
titulo: "Formatando Trabalho Acadêmico conforme ABNT"
descricao: "Roteiro prático para formatar um trabalho acadêmico seguindo as principais normas ABNT no LaTeX."
tipo: "roteiro"
topico: "normas-abnt"
dificuldade: "basico"
tipoTrabalho: "tcc"
etapa: "formatacao"
tags: ["abnt", "normas", "formatacao", "tcc", "margens"]
---

## Pré-requisitos

- LaTeX instalado (veja o Guia de Instalação)
- Conhecimento básico de LaTeX
- Template TCC disponível (veja seção de Templates)

## Objetivo

Formatar um documento acadêmico seguindo as principais normas ABNT para trabalhos de conclusão de curso.

## Sequência de tarefas

### Tarefa 1 — Configurar margens

As normas ABNT determinam:
- Esquerda: 3 cm
- Direita: 2 cm
- Superior: 3 cm
- Inferior: 2 cm

No preâmbulo:

```latex
\usepackage{geometry}
\geometry{
  left=3cm,
  right=2cm,
  top=3cm,
  bottom=2cm
}
```

### Tarefa 2 — Configurar espaçamento

Espaçamento entre linhas deve ser 1.5:

```latex
\usepackage{setspace}
\onehalfspacing
```

### Tarefa 3 — Formatar títulos

Títulos de capítulos devem seguir o padrão ABNT:

```latex
\usepackage{titlesec}

\titleformat{\chapter}[block]
  {\Large\bfseries\centering}
  {Capítulo \thechapter}
  {1em}
  {}
```

### Tarefa 4 — Configurar parágrafos

Recuo de 1.25cm no início dos parágrafos:

```latex
\usepackage{indentfirst}
\setlength{\parindent}{1.25cm}
```

### Tarefa 5 — Fonte

Fonte Times New Roman 12pt:

```latex
\usepackage{times}
```

### Tarefa 6 — Elementos pré-textuais

Incluir capa, folha de rosto, resumo e sumário conforme template.

### Tarefa 7 — Numeração de páginas

```latex
\usepackage{fancyhdr}
\pagestyle{fancy}
\fancyhf{}
\fancyfoot[C]{\thepage}
```

## Checklist

- [ ] Margens configuradas (3cm/2cm/3cm/2cm)
- [ ] Espaçamento 1.5 entre linhas
- [ ] Fonte Times New Roman 12pt
- [ ] Recuo de parágrafo 1.25cm
- [ ] Títulos formatados conforme ABNT
- [ ] Elementos pré-textuais incluídos
- [ ] Numeração de páginas configurada

## Resultado esperado

Um documento formatado conforme ABNT, pronto para conteúdo.

## Referência

Consulte a NBR 14724 (Trabalhos Acadêmicos) para os detalhes completos das normas.
