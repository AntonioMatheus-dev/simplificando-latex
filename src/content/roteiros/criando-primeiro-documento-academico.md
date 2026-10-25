---
titulo: "Criando seu primeiro documento acadêmico"
descricao: "Siga um roteiro passo a passo para criar, organizar e processar um documento acadêmico simples em LaTeX."
tipo: "roteiro"
topico: "estrutura"
tipoTrabalho: "trabalho-disciplina"
dificuldade: "basico"
etapa: "estruturacao"
preRequisitos:
  - "Conhecer os conceitos básicos apresentados na Introdução ao LaTeX"
  - "Ter um editor LaTeX instalado e funcionando"
tags:
  - roteiro-pratico
  - primeiro-documento
  - estrutura
  - trabalho-academico
---

# Criando seu primeiro documento acadêmico


## Objetivo

Ao concluir este roteiro, você terá um documento básico com título, identificação de autoria, data, seções e parágrafos, pronto para ser processado em um ambiente com LaTeX.

Este material apresenta uma estrutura inicial para fins didáticos. Ele **não é um modelo completo de TCC nem garante conformidade com as normas da ABNT**.

## Pré-requisitos

Antes de começar, você deve:

- conhecer a estrutura básica de um arquivo `.tex`;
- saber distinguir o preâmbulo do corpo do documento;
- ter acesso a um editor e a um ambiente de compilação LaTeX.

Se ainda não estudou esses conceitos, comece pelo tutorial **Introdução ao LaTeX**.

## Etapa 1 — Criar o arquivo

Crie um arquivo chamado `primeiro-documento-academico.tex`.

Abra o arquivo no editor de sua preferência e insira a estrutura inicial:

```latex
\documentclass[a4paper,12pt]{article}

\begin{document}

\end{document}
```

### Confira

- [ ] O arquivo possui a extensão `.tex`.
- [ ] A classe escolhida é `article`.
- [ ] O documento possui início e fim do ambiente principal.

A opção `a4paper` solicita papel A4, e `12pt` define o tamanho-base da fonte da classe.

## Etapa 2 — Adicionar título, autoria e data

Antes de `\begin{document}`, adicione:

```latex
\title{Meu Primeiro Trabalho Acadêmico}
\author{Nome do Estudante}
\date{\today}
```

Depois de `\begin{document}`, insira:

```latex
\maketitle
```

O arquivo ficará assim:

```latex
\documentclass[a4paper,12pt]{article}

\title{Meu Primeiro Trabalho Acadêmico}
\author{Nome do Estudante}
\date{\today}

\begin{document}

\maketitle

\end{document}
```

Substitua o nome de exemplo pelo nome que deseja utilizar no exercício.

### Entenda os comandos

- `\title{...}` define o título.
- `\author{...}` define a autoria.
- `\date{...}` define a data.
- `\today` utiliza a data reconhecida pelo ambiente de compilação.
- `\maketitle` solicita a apresentação dessas informações no documento.

### Confira

- [ ] O título foi definido no preâmbulo.
- [ ] A autoria foi preenchida.
- [ ] O comando `\maketitle` está dentro do documento.

## Etapa 3 — Organizar o conteúdo em seções

Após `\maketitle`, acrescente:

```latex
\section{Introdução}

Este trabalho apresenta um tema de estudo e explica sua importância.

\section{Objetivos}

O objetivo geral é apresentar o assunto de maneira organizada.

\subsection{Objetivo específico}

Descrever um aspecto particular do tema escolhido.

\section{Considerações finais}

Este espaço será utilizado para sintetizar as principais ideias
apresentadas no trabalho.
```

Os comandos `\section` e `\subsection` organizam o texto hierarquicamente. Na classe `article`, `\section` cria uma seção e `\subsection` cria uma subdivisão.

Os títulos e a numeração são gerenciados pelo LaTeX, de acordo com a classe e as configurações do documento.

### Confira

- [ ] O documento possui pelo menos três seções.
- [ ] Existe uma subseção.
- [ ] Cada seção possui conteúdo relacionado ao seu título.

## Etapa 4 — Separar os parágrafos

Em LaTeX, uma linha em branco no arquivo-fonte separa parágrafos.

Por exemplo:

```latex
\section{Introdução}

O primeiro parágrafo apresenta o tema do trabalho.

O segundo parágrafo explica a relevância do assunto
e contextualiza o problema estudado.
```

Evite inserir comandos de quebra de linha para tentar simular todos os parágrafos. Para texto corrido, separe os parágrafos de forma natural usando linhas em branco.

### Confira

- [ ] Os parágrafos estão separados no código-fonte.
- [ ] O texto está organizado em frases completas.
- [ ] Não utilizei quebras de linha desnecessárias para simular parágrafos.

## Etapa 5 — Processar o documento

Salve as alterações e processe o arquivo usando seu ambiente LaTeX.

Depois, abra o PDF gerado e confira:

- se o título aparece;
- se a autoria e a data estão corretas;
- se as seções aparecem na ordem esperada;
- se os parágrafos estão legíveis;
- se houve mensagens de erro durante o processamento.

Se o PDF não for gerado, leia as mensagens da ferramenta e confira se todos os ambientes e comandos foram escritos corretamente.

## Etapa 6 — Personalizar o trabalho

Agora substitua o conteúdo de exemplo por um tema de sua escolha.

Sugestões:

- uso de tecnologia na educação;
- sustentabilidade no campus;
- introdução à programação;
- aplicações de matemática em situações cotidianas.

Mantenha a estrutura e escreva conteúdo próprio em cada seção.

## Resultado esperado

Ao terminar, você deverá ter:

- um arquivo-fonte `.tex`;
- um documento organizado por seções;
- título, autoria e data;
- parágrafos de texto;
- um PDF gerado, caso o ambiente LaTeX esteja corretamente configurado.

## Checklist final

- [ ] Criei e salvei o arquivo `.tex`.
- [ ] Defini título, autoria e data.
- [ ] Incluí o comando `\maketitle`.
- [ ] Organizei o texto com `\section` e `\subsection`.
- [ ] Separei os parágrafos adequadamente.
- [ ] Processei o documento ou identifiquei o problema de configuração.
- [ ] Revisei o PDF gerado, quando disponível.

## Próximo passo

Continue pelo tutorial **Estrutura de documentos LaTeX** para aprofundar o uso de seções, hierarquia de títulos e organização de textos maiores.

Depois, estude **Formatação de texto** para aprender a aplicar recursos de formatação ao conteúdo.
