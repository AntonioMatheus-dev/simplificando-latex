---
titulo: "Criando Tabelas no LaTeX"
descricao: "Aprenda a criar tabelas com linhas, colunas, alinhamentos, legendas e referências em documentos LaTeX."
tipo: "tutorial"
topico: "tabelas"
dificuldade: "basico"
etapa: "elementos"
preRequisitos:
  - "Conhecer a estrutura básica de um documento LaTeX"
tags:
  - tabelas
  - tabular
  - linhas
  - colunas
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de criar tabelas no LaTeX, alinhar dados, utilizar bordas, mesclar colunas e inserir legendas e referências.

## Pré-requisitos

- Conhecer a estrutura básica de um documento LaTeX.
- Ter um editor LaTeX disponível.
- Ter uma distribuição LaTeX instalada, caso deseje compilar o documento localmente.

## Introdução

Tabelas permitem organizar informações em linhas e colunas, facilitando a comparação de dados em relatórios, artigos e trabalhos acadêmicos.

No LaTeX, o ambiente `tabular` organiza o conteúdo da tabela. Já o ambiente `table` permite incluir recursos como legenda, numeração automática e posicionamento como elemento flutuante.

Esses ambientes têm funções diferentes e podem ser utilizados em conjunto.

## 1. Criando uma tabela simples

Veja um exemplo básico:

```latex
\begin{tabular}{lcr}
  Nome   & Nota & Situação \\
  Ana    & 8.5  & Aprovada \\
  Bruno  & 6.0  & Aprovado \\
\end{tabular}
```

Observe os elementos:

- `\begin{tabular}{lcr}` inicia a tabela e define três colunas.
- `l` alinha o conteúdo à esquerda.
- `c` centraliza o conteúdo.
- `r` alinha o conteúdo à direita.
- `&` separa as células de uma mesma linha.
- `\\` encerra uma linha.

A especificação `{lcr}` precisa corresponder à quantidade de colunas da tabela.

## 2. Adicionando linhas horizontais

O comando `\hline` cria uma linha horizontal:

```latex
\begin{tabular}{lcr}
  \hline
  Nome   & Nota & Situação \\
  \hline
  Ana    & 8.5  & Aprovada \\
  Bruno  & 6.0  & Aprovado \\
  Carla  & 4.5  & Reprovada \\
  \hline
\end{tabular}
```

O comando pode ser utilizado no início, entre as linhas ou no final da tabela.

## 3. Criando bordas verticais e horizontais

O símbolo `|` na especificação das colunas adiciona bordas verticais:

```latex
\begin{tabular}{|l|c|r|}
  \hline
  Produto & Preço & Quantidade \\
  \hline
  Caderno & 15.00 & 3 \\
  Caneta  & 2.50  & 5 \\
  \hline
\end{tabular}
```

Nesse exemplo, as barras verticais delimitam as colunas e `\hline` cria as linhas horizontais.

Bordas completas são úteis para aprender a estrutura do ambiente. Em tabelas acadêmicas, porém, muitas vezes é preferível utilizar menos linhas para melhorar a leitura.

## 4. Mesclando colunas

O comando `\multicolumn` permite que uma célula ocupe mais de uma coluna.

Considere este exemplo:

```latex
\begin{tabular}{|l|c|c|}
  \hline
  \multicolumn{2}{|c|}{Identificação} & Nota \\
  \hline
  Matrícula & Nome  & Nota final \\
  \hline
  001       & Ana   & 8.5 \\
  002       & Bruno & 6.0 \\
  \hline
\end{tabular}
```

No comando `\multicolumn{2}{|c|}{Identificação}`:

- `2` indica que a célula ocupará duas colunas.
- `|c|` define o alinhamento centralizado e as bordas da célula.
- `Identificação` é o conteúdo exibido.

A quantidade de colunas ocupadas por `\multicolumn` precisa ser compatível com a estrutura da tabela.

## 5. Diferenciando `tabular` e `table`

O ambiente `tabular` organiza as células. Para acrescentar uma legenda e uma numeração automática, podemos colocá-lo dentro de `table`:

```latex
\begin{table}[htbp]
  \centering
  \caption{Notas finais da turma}
  \label{tab:notas}
  \begin{tabular}{lcc}
    \hline
    Aluno  & Nota & Situação \\
    \hline
    Ana    & 8.5  & Aprovada \\
    Bruno  & 6.0  & Aprovado \\
    Carla  & 4.5  & Reprovada \\
    \hline
  \end{tabular}
\end{table}
```

Entenda os comandos:

- `table` cria um ambiente para posicionar a tabela como elemento flutuante.
- `[htbp]` indica posições preferenciais: aqui, topo, parte inferior ou página dedicada a elementos flutuantes.
- `\centering` centraliza a tabela.
- `\caption{...}` cria a legenda numerada.
- `\label{...}` cria uma identificação para referências cruzadas.

O LaTeX pode posicionar a tabela em outro local, conforme a organização da página. A opção `[htbp]` oferece possibilidades, mas não garante uma posição exata.

## 6. Referenciando uma tabela

Depois de definir um rótulo, utilize `\ref` para mencionar a tabela no texto:

```latex
A Tabela~\ref{tab:notas} apresenta as notas finais da turma.
```

O comando `\ref{tab:notas}` é substituído pelo número correspondente à tabela.

Coloque `\label` depois de `\caption` para associar o rótulo à numeração correta.

Se a referência aparecer como `??` na primeira compilação, compile novamente para atualizar as informações.

## 7. Tabelas acadêmicas com o pacote booktabs

Para tabelas com aparência mais limpa, o pacote `booktabs` oferece comandos específicos para linhas horizontais:

- `\toprule`: linha superior.
- `\midrule`: linha que separa o cabeçalho dos dados.
- `\bottomrule`: linha inferior.

Adicione o pacote ao preâmbulo:

```latex
\usepackage{booktabs}
```

Depois, utilize:

```latex
\begin{tabular}{lcc}
  \toprule
  Aluno  & Nota & Situação \\
  \midrule
  Ana    & 8.5  & Aprovada \\
  Bruno  & 6.0  & Aprovado \\
  Carla  & 4.5  & Reprovada \\
  \bottomrule
\end{tabular}
```

O `booktabs` é uma alternativa para produzir tabelas legíveis, especialmente quando não é necessário desenhar bordas em todas as células. Siga as regras de apresentação exigidas pela sua instituição.

## 8. Exemplo completo

Salve o código a seguir como `tabela-exemplo.tex`:

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}

\title{Exemplo de Tabela}
\author{Nome do Autor}
\date{\today}

\begin{document}

\maketitle

\section{Resultados}

A Tabela~\ref{tab:notas} apresenta as notas finais da turma.

\begin{table}[htbp]
  \centering
  \caption{Notas finais da turma}
  \label{tab:notas}
  \begin{tabular}{|l|c|c|}
    \hline
    Aluno  & Nota & Situação \\
    \hline
    Ana    & 8.5  & Aprovada \\
    Bruno  & 6.0  & Aprovado \\
    Carla  & 4.5  & Reprovada \\
    Daniel & 7.0  & Aprovado \\
    \hline
  \end{tabular}
\end{table}

A tabela permite comparar as notas e as situações
dos estudantes.

\end{document}
```

Compile pelo editor LaTeX ou execute no terminal, dentro da pasta onde salvou o arquivo:

```bash
pdflatex tabela-exemplo.tex
```

Se necessário, compile novamente para atualizar as referências.

## 9. Erros comuns

- **Quantidade incorreta de colunas:** confira se a especificação do `tabular` corresponde às células de cada linha.
- **Esquecer `&`:** cada `&` separa duas células.
- **Esquecer `\\`:** utilize o comando para encerrar cada linha de dados.
- **Legenda sem numeração correta:** coloque `\label` depois de `\caption`.
- **Tabela muito larga:** reduza o conteúdo, reorganize as colunas ou consulte recursos de tabelas com largura controlada.
- **Referência exibindo `??`:** compile novamente e confirme se o rótulo foi escrito corretamente.
- **Pacote ausente:** se utilizar `booktabs`, confirme que ele está instalado na distribuição LaTeX.

## 10. Exercício prático

Crie uma tabela de produtos com as seguintes características:

1. Três colunas: `Produto`, `Preço` e `Quantidade`.
2. Quatro linhas de dados.
3. Bordas horizontais e verticais.
4. Uma legenda chamada `Tabela de Produtos`.
5. Um rótulo como `tab:produtos`.
6. Um parágrafo que faça referência à tabela com `\ref`.

### Checklist de verificação

- [ ] A tabela possui três colunas.
- [ ] Os dados estão alinhados corretamente.
- [ ] As bordas foram exibidas.
- [ ] A legenda e a numeração aparecem no PDF.
- [ ] A referência no texto aponta para a tabela correta.
- [ ] O documento foi compilado sem erros.

## Próximos passos

Depois de aprender a organizar dados em tabelas, avance para o tutorial sobre equações matemáticas, que apresenta modos matemáticos, frações, raízes e expressões numeradas.