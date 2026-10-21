---
titulo: "Estrutura Básica de um Documento LaTeX"
descricao: "Aprenda a organizar um documento LaTeX, compreender o preâmbulo e o corpo e gerar seu primeiro PDF."
tipo: "tutorial"
topico: "estrutura"
dificuldade: "basico"
etapa: "iniciacao"
preRequisitos:
  - "Conhecer os conceitos introdutórios do LaTeX"
tags:
  - estrutura
  - documentclass
  - preambulo
  - begin
  - end
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de criar um documento LaTeX básico, identificar suas partes principais e gerar um arquivo PDF.

## Pré-requisitos

- Ter um editor de texto ou editor LaTeX disponível.
- Ter uma distribuição LaTeX instalada, caso deseje compilar o documento localmente. Consulte o guia de instalação do LaTeX, se necessário.

## 1. Entendendo a estrutura de um documento

Um documento LaTeX é organizado em duas partes principais:

- **Preâmbulo:** contém a declaração da classe do documento, os pacotes e as configurações gerais.
- **Corpo:** contém o conteúdo que aparecerá no documento final, como títulos, parágrafos, seções, imagens e equações.

Essa separação facilita a organização, a manutenção e a formatação do arquivo.

## 2. Declarando a classe do documento

Todo documento LaTeX começa com uma declaração de classe. Por exemplo:

```latex
\documentclass[12pt,a4paper]{article}
```

Nessa declaração:

- `\documentclass` define a classe do documento.
- `12pt` indica o tamanho-base da fonte.
- `a4paper` define o formato do papel.
- `article` seleciona a classe utilizada.

Algumas classes comuns são:

| Classe | Uso típico |
|---|---|
| `article` | Artigos, textos curtos e trabalhos simples |
| `report` | Relatórios e documentos mais extensos |
| `book` | Livros e documentos organizados em capítulos |

A escolha da classe influencia a organização e a formatação padrão do documento. Ela não garante, por si só, que o texto esteja de acordo com normas acadêmicas específicas.

## 3. Configurando o preâmbulo

O preâmbulo começa depois de `\documentclass` e termina antes de `\begin{document}`. É nele que adicionamos pacotes e configurações.

Veja um exemplo:

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}
\usepackage{graphicx}
```

Os comandos utilizados são:

- `\usepackage[T1]{fontenc}` configura a codificação das fontes utilizadas pelo pdfLaTeX.
- `\usepackage[brazil]{babel}` configura convenções linguísticas do português do Brasil, como a hifenização e os nomes de determinados elementos.
- `\usepackage{graphicx}` permite inserir e dimensionar imagens.

Materiais mais antigos podem apresentar o comando `\usepackage[utf8]{inputenc}`. Em distribuições LaTeX modernas, o UTF-8 normalmente já é o padrão para a entrada de texto, portanto esse pacote costuma ser desnecessário. Em ambientes antigos, a configuração pode depender da distribuição e do compilador utilizados.

**Atenção:** os pacotes devem ser carregados no preâmbulo, antes de `\begin{document}`.

## 4. Escrevendo o corpo do documento

O corpo começa com `\begin{document}` e termina com `\end{document}`. É nessa região que escrevemos o conteúdo principal.

```latex
\begin{document}

\title{Meu Documento}
\author{Meu Nome}
\date{\today}
\maketitle

\section{Introdução}
Este é o conteúdo do meu documento.

\section{Desenvolvimento}
Aqui apresento as principais informações.

\end{document}
```

Entenda os comandos:

- `\begin{document}` inicia o corpo do documento.
- `\title{...}` define o título.
- `\author{...}` informa a autoria.
- `\date{\today}` utiliza a data atual.
- `\maketitle` gera o bloco de título.
- `\section{...}` cria uma seção.
- `\end{document}` encerra o documento.

Os comandos `\title`, `\author` e `\date` definem as informações do título. O comando `\maketitle` é responsável por exibi-las no documento.

## 5. Documento completo

Crie um arquivo chamado `documento.tex` e copie o exemplo abaixo:

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}

\title{Meu Primeiro Documento}
\author{Seu Nome}
\date{\today}

\begin{document}

\maketitle

\section{Introdução}
Bem-vindo ao mundo do \LaTeX!

\section{Desenvolvimento}
Este documento demonstra a estrutura básica.

\section{Conclusão}
Este é o encerramento do documento de exemplo.

\end{document}
```

Observe que as informações do título estão definidas no preâmbulo, enquanto `\maketitle` aparece dentro do corpo.

## 6. Compilando o documento

Se você tiver uma distribuição LaTeX instalada, abra o terminal na pasta em que salvou `documento.tex` e execute:

```bash
pdflatex documento.tex
```

Se a compilação terminar corretamente, será gerado o arquivo `documento.pdf` na mesma pasta.

Você também pode compilar utilizando a opção correspondente do seu editor LaTeX. Os nomes e a localização dos comandos variam conforme o programa.

## 7. Erros comuns

- **Esquecer `\begin{document}`:** o documento não terá a estrutura necessária para compilar corretamente.
- **Esquecer `\end{document}`:** o arquivo ficará incompleto e poderá gerar erros.
- **Colocar `\usepackage` depois de `\begin{document}`:** os pacotes devem ser carregados no preâmbulo.
- **Esquecer as chaves de um comando:** comandos como `\title{Meu Documento}` precisam ter seus argumentos delimitados corretamente.
- **Executar a compilação na pasta errada:** o terminal precisa localizar o arquivo `.tex`, ou você deve informar o caminho até ele.

## 8. Exercício prático

Crie uma segunda versão do documento com as seguintes alterações:

1. Troque a classe `article` por `report`.
2. Altere o título para `Meu Primeiro Relatório`.
3. Informe seu nome no campo de autoria.
4. Crie duas seções chamadas `Objetivo` e `Resultado`.
5. Escreva pelo menos um parágrafo em cada seção.
6. Compile o arquivo e abra o PDF gerado.

### Checklist de verificação

- [ ] O arquivo começa com `\documentclass`.
- [ ] Os pacotes estão no preâmbulo.
- [ ] O conteúdo está entre `\begin{document}` e `\end{document}`.
- [ ] O título e a autoria aparecem no PDF.
- [ ] As duas seções estão presentes.
- [ ] O PDF foi gerado sem erros de compilação.

## Próximos passos

Depois de compreender a estrutura básica, avance para o tutorial **Seções e Capítulos** para aprender a organizar documentos maiores.