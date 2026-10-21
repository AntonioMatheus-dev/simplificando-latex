---
titulo: "Inserindo Imagens no LaTeX"
descricao: "Aprenda a inserir imagens, ajustar dimensões, criar legendas e referenciar figuras em documentos LaTeX."
tipo: "tutorial"
topico: "imagens"
dificuldade: "basico"
etapa: "elementos"
preRequisitos:
  - "Conhecer a estrutura básica de um documento LaTeX"
tags:
  - imagens
  - figuras
  - graphicx
  - incluir
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de inserir imagens em um documento LaTeX, controlar suas dimensões, criar legendas e fazer referências cruzadas.

## Pré-requisitos

- Conhecer a estrutura básica de um documento LaTeX.
- Ter uma imagem disponível para teste, preferencialmente em PNG, JPG ou PDF.
- Ter um editor LaTeX disponível.
- Ter uma distribuição LaTeX instalada, caso deseje compilar o documento localmente.

## Introdução

Imagens ajudam a ilustrar conceitos, apresentar resultados e complementar a explicação de um trabalho acadêmico.

No LaTeX, o pacote `graphicx` oferece o comando `\includegraphics`, utilizado para inserir imagens. Para criar figuras com legenda e numeração automática, podemos utilizar o ambiente `figure`.

## 1. Carregando o pacote

Antes de inserir imagens, adicione o pacote `graphicx` ao preâmbulo do documento, isto é, antes de `\begin{document}`:

```latex
\usepackage{graphicx}
```

Esse pacote permite incluir imagens e controlar suas dimensões por meio de opções como `width` e `height`.

## 2. Organizando os arquivos

Uma forma prática de organizar o projeto é manter o arquivo `.tex` e uma pasta chamada `imagens` no mesmo diretório.

Por exemplo:

```text
meu-projeto/
├── documento.tex
└── imagens/
    ├── foto.png
    └── grafico.png
```

Para incluir `foto.png`, utilize o caminho relativo:

```latex
\includegraphics{imagens/foto.png}
```

O nome do arquivo e o caminho devem corresponder exatamente aos arquivos disponíveis. Em alguns ambientes, diferenças entre letras maiúsculas e minúsculas também importam.

## 3. Inserindo uma imagem

O comando básico é:

```latex
\includegraphics{imagens/foto.png}
```

Ele insere a imagem nas dimensões naturais do arquivo, respeitando as limitações da página e do contexto em que é utilizado.

Para trabalhos acadêmicos, normalmente é melhor ajustar o tamanho e posicionar a imagem dentro de um ambiente `figure`.

## 4. Ajustando as dimensões

Você pode definir a largura da imagem em relação à largura disponível para o texto:

```latex
\includegraphics[width=0.5\textwidth]{imagens/foto.png}
```

Nesse caso, a largura corresponde a 50% de `\textwidth`.

Outros exemplos:

```latex
\includegraphics[width=0.8\textwidth]{imagens/foto.png}

\includegraphics[width=10cm]{imagens/foto.png}

\includegraphics[height=5cm]{imagens/foto.png}
```

- `width=0.8\textwidth` define a largura como 80% da largura do texto.
- `width=10cm` define a largura em centímetros.
- `height=5cm` define a altura em centímetros.

**Dica:** quando quiser preservar a proporção original, prefira definir apenas a largura ou apenas a altura. Se definir ambas sem cuidado, a imagem poderá ficar distorcida.

Também é possível limitar a largura e a altura simultaneamente, preservando a proporção:

```latex
\includegraphics[
  width=0.8\textwidth,
  height=6cm,
  keepaspectratio
]{imagens/foto.png}
```

## 5. Criando uma figura com legenda

O ambiente `figure` permite agrupar uma imagem com sua legenda e sua identificação.

```latex
\begin{figure}[htbp]
  \centering
  \includegraphics[width=0.7\textwidth]{imagens/grafico.png}
  \caption{Gráfico dos resultados obtidos}
  \label{fig:grafico}
\end{figure}
```

Entenda os comandos:

- `[htbp]` sugere possíveis posições: aqui (`h`), topo da página (`t`), parte inferior (`b`) ou página dedicada a figuras (`p`).
- `\centering` centraliza a imagem.
- `\includegraphics` insere o arquivo.
- `\caption{...}` cria a legenda e a numeração automática.
- `\label{...}` define uma identificação que pode ser utilizada em referências cruzadas.

O posicionamento é controlado pelo mecanismo de elementos flutuantes do LaTeX. Por isso, a figura pode aparecer em outro local, mesmo quando você indica uma posição preferencial.

Coloque `\label` depois de `\caption` para que a referência registre o número da figura corretamente.

## 6. Referenciando uma figura

Depois de definir um rótulo, utilize `\ref` para recuperar a numeração da figura:

```latex
Conforme mostrado na Figura~\ref{fig:grafico}, os resultados aumentaram.
```

O comando `\ref{fig:grafico}` é substituído pelo número correspondente à figura.

O símbolo `~` cria um espaço que impede a quebra de linha entre a palavra “Figura” e o número.

Os rótulos são identificadores internos: você pode escolher nomes como `fig:grafico`, `fig:experimento` ou `fig:resultados`. Use nomes únicos e consistentes.

**Importante:** para atualizar as referências e a numeração, pode ser necessário compilar o documento mais de uma vez.

## 7. Formatos de imagem

Ao compilar com `pdflatex`, os formatos mais comuns são:

| Formato | Uso típico |
|---|---|
| PNG | Gráficos, capturas de tela e imagens com transparência |
| JPG/JPEG | Fotografias |
| PDF | Gráficos e ilustrações vetoriais |

Outros compiladores podem aceitar formatos diferentes. Se um arquivo não for reconhecido, verifique o formato e o compilador utilizado.

## 8. Exemplo completo

Crie um arquivo chamado `imagens-exemplo.tex` e coloque uma imagem chamada `grafico.png` dentro da pasta `imagens`, conforme a estrutura apresentada anteriormente.

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}
\usepackage{graphicx}

\title{Exemplo de Inserção de Imagens}
\author{Nome do Autor}
\date{\today}

\begin{document}

\maketitle

\section{Resultados}

A Figura~\ref{fig:resultados} apresenta os resultados obtidos.

\begin{figure}[htbp]
  \centering
  \includegraphics[width=0.7\textwidth]{imagens/grafico.png}
  \caption{Gráfico dos resultados obtidos}
  \label{fig:resultados}
\end{figure}

A Figura~\ref{fig:resultados} pode ser utilizada
como referência durante a discussão dos resultados.

\end{document}
```

Compile o arquivo pelo editor LaTeX ou execute, no terminal, dentro da pasta do projeto:

```bash
pdflatex imagens-exemplo.tex
```

Se necessário, compile novamente para atualizar a referência cruzada.

## 9. Erros comuns

- **Arquivo não encontrado:** confira o nome, a extensão e o caminho da imagem.
- **Pacote não carregado:** verifique se `\usepackage{graphicx}` está no preâmbulo.
- **Imagem muito grande:** ajuste `width` ou `height`.
- **Imagem distorcida:** evite definir largura e altura incompatíveis sem `keepaspectratio`.
- **Referência incorreta:** confirme se o `\label` está depois de `\caption` e se os rótulos são únicos.
- **Figura em local inesperado:** lembre-se de que `figure` é um ambiente flutuante e o LaTeX pode mover a figura.

## 10. Exercício prático

Crie um documento que inclua uma imagem de sua escolha.

1. Salve a imagem na pasta `imagens`.
2. Insira-a com largura de 50% de `\textwidth`.
3. Centralize a imagem em um ambiente `figure`.
4. Adicione a legenda `Minha imagem de exemplo`.
5. Defina um rótulo como `fig:minha-imagem`.
6. Escreva um parágrafo que faça referência à figura usando `\ref`.
7. Compile o documento e confira o resultado.

### Checklist de verificação

- [ ] O pacote `graphicx` está no preâmbulo.
- [ ] A imagem aparece no PDF.
- [ ] A imagem está centralizada e tem o tamanho esperado.
- [ ] A legenda e a numeração são exibidas.
- [ ] A referência no texto aponta para o número correto.
- [ ] O documento foi compilado sem erros.

## Próximos passos

Depois de aprender a inserir imagens, avance para o tutorial sobre criação de tabelas, que apresenta o ambiente `tabular`, alinhamento de colunas e organização de dados.