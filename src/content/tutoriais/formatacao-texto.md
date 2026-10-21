---
titulo: "Formatação de Texto no LaTeX"
descricao: "Aprenda a aplicar negrito, itálico, sublinhado, tamanhos de fonte e estilos de texto em documentos LaTeX."
tipo: "tutorial"
topico: "formatacao"
dificuldade: "basico"
etapa: "formatacao"
preRequisitos:
  - "Conhecer a estrutura básica de um documento LaTeX"
tags:
  - formatacao
  - negrito
  - italico
  - fonte
  - texto
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de aplicar estilos de texto, alterar o tamanho da fonte e combinar formatações em um documento LaTeX.

## Pré-requisitos

- Conhecer a estrutura básica de um documento LaTeX.
- Ter um editor LaTeX disponível.
- Ter uma distribuição LaTeX instalada, caso deseje compilar o documento localmente.

## Introdução

O LaTeX oferece comandos para destacar palavras, enfatizar expressões e ajustar o tamanho do texto. Esses recursos ajudam a organizar as informações e tornam o documento mais legível.

Em trabalhos acadêmicos, é importante usar a formatação com consistência. Evite aplicar estilos apenas para decorar o texto e siga as orientações de apresentação exigidas pelo seu curso ou instituição.

## 1. Negrito

O comando `\textbf{}` aplica negrito ao conteúdo colocado entre as chaves.

```latex
Este é um texto com uma palavra em \textbf{negrito}.
```

O resultado será uma frase em que apenas a palavra "negrito" aparece destacada.

Você também pode formatar uma frase inteira:

```latex
\textbf{Esta frase inteira está em negrito.}
```

## 2. Itálico

O comando `\textit{}` aplica itálico ao texto.

```latex
O termo \textit{software} aparece em itálico.
```

O itálico pode ser utilizado para enfatizar expressões ou destacar termos estrangeiros quando apropriado. Em trabalhos acadêmicos, verifique sempre as orientações de formatação adotadas.

## 3. Sublinhado

O comando `\underline{}` cria uma linha sob o texto.

```latex
Esta palavra está \underline{sublinhada}.
```

O sublinhado pode ser útil em situações específicas, mas deve ser usado com moderação. Em muitos documentos acadêmicos, o negrito ou o itálico são opções mais comuns para destacar informações.

## 4. Alterando o tamanho da fonte

O LaTeX oferece comandos para alterar o tamanho do texto. Entre os mais utilizados estão:

| Comando | Tamanho relativo |
|---|---|
| `\tiny` | Muito pequeno |
| `\scriptsize` | Muito pequeno, acima de `\tiny` |
| `\footnotesize` | Pequeno |
| `\small` | Menor que o normal |
| `\normalsize` | Tamanho normal |
| `\large` | Um pouco maior |
| `\Large` | Maior que `\large` |
| `\LARGE` | Maior que `\Large` |
| `\huge` | Muito grande |
| `\Huge` | O maior desta lista |

Esses comandos são declarações: eles alteram o tamanho a partir do ponto em que aparecem e continuam valendo no escopo atual.

Para aplicar o tamanho somente a um trecho, utilize chaves:

```latex
{\small Este trecho aparece em tamanho menor.}

Este texto volta ao tamanho normal.

{\Large Este trecho aparece em tamanho maior.}
```

As chaves criam um grupo local. Ao terminar o grupo, a formatação anterior é restaurada.

## 5. Combinando estilos

É possível combinar comandos para aplicar mais de uma formatação ao mesmo trecho.

Por exemplo:

```latex
\textbf{\textit{Este texto está em negrito e itálico.}}
```

Também é possível combinar o tamanho da fonte com negrito:

```latex
{\large \textbf{Título em tamanho maior e negrito}}
```

Sempre confira se as chaves de abertura e fechamento estão corretas. Cada comando que recebe um argumento entre chaves precisa ter esse argumento delimitado adequadamente.

## 6. Exemplo completo

Crie um arquivo chamado `formatacao.tex` e copie o código abaixo:

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}

\title{Exemplo de Formatação de Texto}
\author{Nome do Autor}
\date{\today}

\begin{document}

\maketitle

\section{Formatação básica}

O comando \textbf{negrito} destaca uma palavra ou expressão.

O comando \textit{itálico} pode enfatizar um termo ou expressão.

O comando \underline{sublinhado} adiciona uma linha sob o texto.

\section{Combinando estilos}

\textbf{\textit{Este trecho está em negrito e itálico.}}

{\large Este parágrafo começa com uma fonte maior.}

{\small Este parágrafo utiliza uma fonte menor.}

Este texto está no tamanho normal novamente.

\end{document}
```

Compile o arquivo pelo seu editor LaTeX ou, se tiver `pdflatex` instalado, execute no terminal, dentro da pasta do arquivo:

```bash
pdflatex formatacao.tex
```

## 7. Erros comuns

- **Esquecer as chaves:** escreva `\textbf{palavra}`, e não `\textbf palavra`.
- **Aplicar um tamanho sem limitar o escopo:** comandos como `\large` continuam valendo no grupo atual. Use `{...}` quando quiser limitar a alteração.
- **Exagerar na formatação:** muitos estilos diferentes podem prejudicar a leitura.
- **Confundir tamanho da fonte com classe do documento:** `12pt` em `\documentclass` define o tamanho-base, enquanto comandos como `\small` e `\Large` alteram o tamanho de trechos específicos.
- **Usar sublinhado sem necessidade:** escolha a formatação de acordo com a finalidade e as regras do documento.

## 8. Exercício prático

Crie um documento LaTeX com os seguintes elementos:

1. Um título chamado "Praticando Formatação".
2. Um parágrafo com uma palavra em negrito.
3. Uma frase inteira em itálico.
4. Uma palavra sublinhada.
5. Uma frase em tamanho `\Large`, limitada por chaves.
6. Um trecho em negrito e itálico ao mesmo tempo.

### Checklist de verificação

- [ ] O documento compila sem erros.
- [ ] O negrito, o itálico e o sublinhado aparecem corretamente.
- [ ] O trecho em tamanho maior não altera o restante do documento.
- [ ] A combinação de estilos está correta.
- [ ] O PDF foi gerado e revisado.

## Próximos passos

Depois de aprender a formatar texto, avance para os tutoriais sobre imagens e tabelas, que apresentam recursos para organizar elementos visuais e dados no documento.