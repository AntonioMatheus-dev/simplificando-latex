---
titulo: "Seções e Capítulos"
descricao: "Aprenda a organizar documentos LaTeX com seções hierárquicas, capítulos e sumário automático."
tipo: "tutorial"
topico: "estrutura"
dificuldade: "basico"
etapa: "estruturacao"
preRequisitos:
  - "Conhecer a estrutura básica de um documento LaTeX"
tags:
  - secoes
  - capitulos
  - hierarquia
  - sumario
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de organizar um documento LaTeX usando seções hierárquicas, compreender a diferença entre seções numeradas e não numeradas e gerar um sumário automático.

## Pré-requisitos

- Conhecer a estrutura básica de um documento LaTeX.
- Ter um editor LaTeX disponível.
- Ter uma distribuição LaTeX instalada, caso deseje compilar o documento localmente.

## Introdução

A organização do conteúdo em seções facilita a leitura e ajuda o leitor a compreender a estrutura de um texto acadêmico.

O LaTeX oferece comandos que criam títulos hierárquicos e, normalmente, geram sua numeração automaticamente. Também permite criar um sumário a partir desses títulos.

## 1. Comandos de seção

Os principais comandos de organização são:

| Comando | Finalidade | Classes comuns |
|---|---|---|
| `\part{}` | Divide o documento em partes maiores | `article`, `report`, `book` |
| `\chapter{}` | Cria capítulos | `report`, `book` |
| `\section{}` | Cria seções | `article`, `report`, `book` |
| `\subsection{}` | Cria subseções | `article`, `report`, `book` |
| `\subsubsection{}` | Cria subdivisões de subseções | `article`, `report`, `book` |
| `\paragraph{}` | Cria um nível adicional de título | `article`, `report`, `book` |

A disponibilidade e a aparência desses níveis podem variar conforme a classe do documento.

**Atenção:** o comando `\chapter{}` não está disponível na classe `article`. Para documentos com capítulos, utilize `report` ou `book`.

## 2. Criando seções numeradas

Veja um exemplo de hierarquia:

```latex
\section{Introdução}
\subsection{Contextualização}
\subsection{Objetivos}

\section{Desenvolvimento}
\subsection{Metodologia}
\subsection{Resultados}

\section{Conclusão}
```

A numeração é produzida automaticamente. Ao adicionar ou reorganizar seções, o LaTeX ajusta os números durante a compilação.

Não é necessário escrever manualmente números como "1" ou "1.1" nos títulos.

## 3. Criando títulos sem numeração

Em alguns casos, pode ser necessário criar um título sem número. Para isso, acrescente um asterisco ao comando.

Por exemplo:

```latex
\section*{Agradecimentos}
Agradecemos a todos que contribuíram para este trabalho.
```

O asterisco impede a numeração automática dessa seção.

Em geral, títulos criados com comandos estrelados, como `\section*{}`, também não entram automaticamente no sumário. Se desejar incluí-los, será necessário adicionar uma entrada manual ou utilizar uma solução apropriada à classe e ao pacote adotado.

## 4. Gerando o sumário automático

O comando `\tableofcontents` cria um sumário com base nos títulos reconhecidos pelo LaTeX.

Coloque-o no corpo do documento, normalmente depois da página de título e antes da primeira seção ou capítulo:

```latex
\begin{document}

\maketitle
\tableofcontents

\section{Introdução}
Conteúdo da introdução.

\section{Desenvolvimento}
Conteúdo do desenvolvimento.

\end{document}
```

O sumário é atualizado a partir das informações registradas durante a compilação. Ao utilizar `pdflatex` diretamente, pode ser necessário compilar o documento duas vezes para que os títulos e as páginas apareçam corretamente.

## 5. Exemplo completo com a classe article

O exemplo abaixo apresenta título, sumário, seções e subseções.

Salve o código como `secoes.tex`:

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}

\title{Trabalho Acadêmico}
\author{Nome do Autor}
\date{\today}

\begin{document}

\maketitle
\tableofcontents

\section{Introdução}
Apresentação do tema.

\subsection{Contextualização}
Contexto do problema estudado.

\subsection{Objetivos}
Descrição dos objetivos do trabalho.

\section{Desenvolvimento}
Apresentação da análise e discussão.

\subsection{Metodologia}
Descrição dos métodos utilizados.

\subsection{Resultados}
Apresentação dos resultados obtidos.

\section{Conclusão}
Considerações finais do trabalho.

\end{document}
```

## 6. Exemplo com capítulos usando report

Para praticar capítulos, altere a classe do documento para `report`:

```latex
\documentclass[12pt,a4paper]{report}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}

\title{Meu Primeiro Relatório}
\author{Nome do Autor}
\date{\today}

\begin{document}

\maketitle
\tableofcontents

\chapter{Introdução}
Apresentação do tema e dos objetivos.

\chapter{Metodologia}
Descrição dos procedimentos adotados.

\section{Coleta de dados}
Explique como os dados foram obtidos.

\section{Análise dos dados}
Descreva como os dados foram analisados.

\end{document}
```

Nesse exemplo, `\chapter{}` cria os capítulos, enquanto `\section{}` cria subdivisões dentro deles.

## 7. Resultado esperado

Após compilar os exemplos, você deverá observar:

- Um título com autoria e data.
- Um sumário com os títulos e suas páginas.
- Seções ou capítulos com numeração automática.
- Uma hierarquia visual que diferencia os níveis do documento.

A aparência exata depende da classe e das configurações utilizadas.

## 8. Exercício prático

Crie um documento usando a classe `report` com os seguintes elementos:

1. Um título chamado "Relatório de Atividades".
2. Um sumário automático.
3. Um capítulo chamado "Introdução".
4. Um capítulo chamado "Metodologia".
5. Duas seções dentro de "Metodologia": "Coleta de dados" e "Análise dos dados".
6. Um parágrafo de conteúdo em cada seção ou capítulo.

### Checklist de verificação

- [ ] O documento utiliza a classe `report`.
- [ ] Os capítulos foram criados com `\chapter{}`.
- [ ] As subdivisões foram criadas com `\section{}`.
- [ ] O sumário aparece no PDF.
- [ ] A numeração foi gerada automaticamente.
- [ ] O documento foi compilado sem erros.

## Próximos passos

Depois de aprender a estruturar o documento, avance para os tutoriais de formatação de texto, imagens e tabelas para conhecer outros recursos usados na produção de trabalhos acadêmicos.