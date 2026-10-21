---
titulo: "Escrevendo Equações Matemáticas"
descricao: "Aprenda a escrever expressões matemáticas, frações, raízes, potências, sistemas e equações numeradas no LaTeX."
tipo: "tutorial"
topico: "equacoes"
dificuldade: "basico"
etapa: "elementos"
preRequisitos:
  - "Conhecer a estrutura básica de um documento LaTeX"
tags:
  - equacoes
  - matematica
  - fracoes
  - simbolos
  - formulas
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de escrever expressões matemáticas dentro de parágrafos, destacar fórmulas, utilizar símbolos matemáticos, criar equações numeradas e organizar sistemas de equações.

## Pré-requisitos

- Conhecer a estrutura básica de um documento LaTeX.
- Saber criar e compilar um documento simples.

## Introdução

O LaTeX é amplamente utilizado em documentos científicos e acadêmicos porque oferece recursos para representar expressões matemáticas com consistência tipográfica.

As fórmulas são escritas por meio de comandos e ambientes específicos. Ao contrário de um editor de texto comum, muitos símbolos matemáticos precisam ser representados por comandos, como `\alpha`, `\times` e `\sqrt`.

## 1. Modos matemáticos

O LaTeX oferece diferentes formas de inserir expressões matemáticas.

### Expressões dentro do texto

Para escrever uma fórmula no meio de um parágrafo, utilize cifrões:

```latex
A área do círculo é $A = \pi r^2$.
```

A expressão matemática aparece integrada à frase.

### Expressões destacadas

Para exibir uma fórmula em uma linha separada, utilize `\[ ... \]`:

```latex
A fórmula da área do círculo é:

\[
  A = \pi r^2
\]
```

Esse formato não gera numeração automática.

**Importante:** não utilize o ambiente `equation` dentro de `\[ ... \]`. Escolha um único ambiente matemático para cada expressão.

## 2. Símbolos matemáticos básicos

Muitos símbolos são escritos por meio de comandos iniciados por uma barra invertida.

| Símbolo | Comando | Significado |
|---|---|---|
| \(\times\) | `\times` | Multiplicação |
| \(\div\) | `\div` | Divisão |
| \(\pm\) | `\pm` | Mais ou menos |
| \(\leq\) | `\leq` | Menor ou igual |
| \(\geq\) | `\geq` | Maior ou igual |
| \(\neq\) | `\neq` | Diferente |
| \(\approx\) | `\approx` | Aproximadamente igual |
| \(\infty\) | `\infty` | Infinito |
| \(\pi\) | `\pi` | Letra grega pi |
| \(\alpha\) | `\alpha` | Letra grega alfa |
| \(\sum\) | `\sum` | Somatório |
| \(\int\) | `\int` | Integral |

Esses comandos devem ser utilizados no modo matemático.

Exemplo:

```latex
Se $x \geq 0$, então $x^2 \geq 0$.
```

## 3. Frações

Utilize `\frac{numerador}{denominador}` para construir frações:

```latex
\[
  \frac{a}{b}
\]
```

Os argumentos entre chaves indicam o numerador e o denominador.

Também é possível utilizar expressões mais complexas:

```latex
\[
  \frac{x^2 + 1}{y + 3}
\]
```

Para escrever uma fração dentro de outra, basta combinar os comandos:

```latex
\[
  \frac{1}{1 + \frac{a}{b}}
\]
```

## 4. Potências e índices

Use `^` para expoentes e `_` para índices inferiores.

```latex
\[
  x^2
\]

\[
  x_i
\]

\[
  x^{n+1}
\]

\[
  a_{ij}
\]
```

Quando o expoente ou índice tiver mais de um caractere, utilize chaves.

Por exemplo, `x^{n+1}` representa uma potência cujo expoente é `n+1`. Sem as chaves, apenas o caractere imediatamente após `^` será considerado expoente.

## 5. Raízes

O comando `\sqrt{...}` representa a raiz quadrada:

```latex
\[
  \sqrt{x}
\]

\[
  \sqrt{x^2 + y^2}
\]
```

Para representar uma raiz de outro índice, informe o índice entre colchetes:

```latex
\[
  \sqrt[3]{x}
\]

\[
  \sqrt[n]{a+b}
\]
```

O primeiro exemplo representa a raiz cúbica de \(x\), enquanto o segundo representa a raiz de índice \(n\).

## 6. Equações numeradas

Quando uma fórmula precisa ser identificada e citada no texto, utilize o ambiente `equation`:

```latex
\begin{equation}
  E = mc^2
  \label{eq:energia}
\end{equation}
```

O LaTeX gera a numeração automaticamente.

Para referenciar a equação, escreva:

```latex
A Equação~\ref{eq:energia} relaciona energia e massa.
```

O comando `\label` deve ficar depois da expressão ou, de forma simples e segura, no final do conteúdo do ambiente `equation`.

Para uma fórmula destacada sem numeração, prefira `\[ ... \]`.

## 7. Alinhando várias equações

O ambiente `align`, disponibilizado pelo pacote `amsmath`, permite alinhar expressões em um ponto específico, geralmente o sinal de igualdade.

Adicione ao preâmbulo:

```latex
\usepackage{amsmath}
```

Depois, escreva:

```latex
\begin{align}
  x + y &= 10 \\
  x - y &= 2
\end{align}
```

O símbolo `&` indica o ponto de alinhamento, e `\\` separa as linhas.

O ambiente `align` numera as linhas por padrão. Para não numerar nenhuma delas, utilize `align*`:

```latex
\begin{align*}
  x + y &= 10 \\
  x - y &= 2
\end{align*}
```

O asterisco indica que a numeração automática será omitida.

## 8. Sistemas de equações

O ambiente `cases` permite agrupar expressões com uma chave à esquerda:

```latex
\[
\begin{cases}
  x + y = 10 \\
  x - y = 2
\end{cases}
\]
```

Para numerar o sistema como uma única equação, coloque-o dentro de `equation`:

```latex
\begin{equation}
\begin{cases}
  2x + 3y = 12 \\
  x - y = 1
\end{cases}
\label{eq:sistema}
\end{equation}
```

Depois, é possível mencionar o sistema no texto:

```latex
O sistema apresentado na Equação~\ref{eq:sistema}
possui duas incógnitas.
```

## 9. Exemplo completo

Crie um arquivo chamado `equacoes-exemplo.tex` com o seguinte conteúdo:

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}
\usepackage{amsmath}

\title{Exemplo de Equações Matemáticas}
\author{Nome do Autor}
\date{\today}

\begin{document}

\maketitle

\section{Expressões Matemáticas}

A área de um círculo de raio $r$ é dada por
$A = \pi r^2$.

Uma expressão destacada pode ser escrita assim:

\[
  A = \pi r^2
\]

\section{Equação do Segundo Grau}

As raízes de uma equação do segundo grau podem ser
calculadas pela fórmula:

\begin{equation}
  x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
  \label{eq:bhaskara}
\end{equation}

A Equação~\ref{eq:bhaskara} apresenta a fórmula
resolutiva da equação do segundo grau, com $a \neq 0$.

\section{Sistema de Equações}

Considere o sistema:

\begin{equation}
\begin{cases}
  2x + 3y = 12 \\
  x - y = 1
\end{cases}
\label{eq:sistema}
\end{equation}

O sistema da Equação~\ref{eq:sistema} reúne duas
equações com as incógnitas $x$ e $y$.

\section{Alinhamento}

Podemos apresentar etapas de um cálculo alinhadas:

\begin{align*}
  x + y &= 10 \\
  x - y &= 2
\end{align*}

\end{document}
```

Compile o arquivo pelo seu editor LaTeX ou execute:

```bash
pdflatex equacoes-exemplo.tex
```

Pode ser necessário compilar mais de uma vez para atualizar as referências cruzadas.

## 10. Erros comuns

- **Esquecer o modo matemático:** comandos como `\frac`, `\sqrt` e `\alpha` precisam ser usados no modo matemático.
- **Esquecer as chaves:** utilize `x^{n+1}` para que todo o conteúdo seja tratado como expoente.
- **Usar `&` fora do contexto adequado:** no ambiente `align`, ele marca o ponto de alinhamento; não é um separador genérico para fórmulas.
- **Esquecer o pacote `amsmath`:** ambientes como `align` dependem desse pacote.
- **Combinar ambientes incompatíveis:** não envolva `equation` em `\[ ... \]`.
- **Referência exibindo `??`:** verifique o rótulo e compile novamente.
- **Numeração indesejada:** utilize ambientes com asterisco, como `align*`, quando não precisar de números.

## 11. Exercício prático

Crie um documento com os seguintes elementos:

1. Uma expressão inline que contenha a condição \(a > 0\).
2. A fórmula de Bhaskara em modo destacado.
3. Uma equação numerada que represente a área de um triângulo, utilizando \(A = \frac{b h}{2}\).
4. Uma referência à equação da área no texto.
5. Um sistema com duas equações usando `cases`.

### Checklist de verificação

- [ ] As expressões inline aparecem dentro dos parágrafos.
- [ ] As fórmulas destacadas aparecem em linhas separadas.
- [ ] Frações, raízes, expoentes e índices estão corretos.
- [ ] As equações numeradas apresentam numeração automática.
- [ ] As referências cruzadas mostram os números corretos.
- [ ] O documento compila sem erros.

## Próximos passos

Depois de aprender a escrever expressões matemáticas, avance para o conteúdo sobre citações e referências bibliográficas para descobrir como mencionar fontes e organizar a bibliografia de um trabalho acadêmico.