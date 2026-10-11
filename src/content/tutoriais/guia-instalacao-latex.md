---
titulo: "Guia de Instalação do LaTeX no Windows e Linux"
descricao: "Tutorial passo a passo para instalar e configurar um ambiente LaTeX no Windows ou Linux, verificando se a instalação está funcionando corretamente."
tipo: "tutorial"
topico: "instalacao-configuracao"
dificuldade: "basico"
preRequisitos: ["Computador com Windows ou Linux", "Conexão com a internet", "Espaço livre em disco para a instalação"]
tags: ["instalacao", "latex", "miktex", "tex-live", "windows", "linux", "configuracao", "ambiente"]
---

## Visão geral

Para utilizar o LaTeX, é necessário instalar uma **distribuição LaTeX**. A distribuição fornece os programas, pacotes e ferramentas necessários para transformar um arquivo `.tex` em um documento, normalmente um arquivo PDF.

Neste tutorial, serão apresentadas duas opções:

- **Windows:** MiKTeX
- **Linux:** TeX Live

> **Importante:** LaTeX, distribuição LaTeX e editor são coisas diferentes.
>
> - **LaTeX** é o sistema utilizado para produzir documentos.
> - **MiKTeX** e **TeX Live** são distribuições que fornecem os programas e pacotes necessários para utilizar o LaTeX.
> - **TeXstudio**, **VS Code** e outros são editores que facilitam a escrita dos arquivos `.tex`.

Ao final deste tutorial, você deverá conseguir criar e compilar um documento LaTeX simples.

## Antes de começar

Você precisará de:

- Um computador com **Windows ou Linux**
- Conexão com a internet
- Espaço livre em disco para instalar a distribuição e seus pacotes
- Permissão para instalar programas no computador

Não é necessário instalar o LaTeX e um editor ao mesmo tempo. Primeiro vamos instalar e verificar a distribuição LaTeX. Depois você poderá escolher o editor de sua preferência.

# Instalação no Windows

No Windows, este tutorial utiliza o **MiKTeX** como distribuição LaTeX.

## Pré-requisitos

- Windows 10 ou posterior
- Conexão com a internet
- Espaço livre em disco
- Permissão para instalar programas

## Passo 1 — Download do MiKTeX

Acesse o site oficial do MiKTeX e procure a opção de download para Windows.

[Site oficial do MiKTeX](https://miktex.org/download?utm_source=chatgpt.com)

Baixe o instalador correspondente ao Windows.

## Passo 2 — Instalação

1. Execute o instalador baixado.
2. Na tela de boas-vindas, avance para a próxima etapa.
3. Aceite os termos de licença.
4. Escolha a opção de instalação desejada.
5. Mantenha o diretório padrão, caso não tenha um motivo específico para alterá-lo.
6. Quando solicitado sobre a instalação automática de pacotes ausentes, permita que o MiKTeX instale os pacotes necessários automaticamente.
7. Conclua a instalação.

## Passo 3 — Atualização e configuração

Após a instalação, abra o **MiKTeX Console** pelo menu Iniciar.

Utilize o MiKTeX Console para:

- Verificar atualizações;
- Atualizar os pacotes instalados;
- Verificar o estado da instalação;
- Ajustar configurações do MiKTeX quando necessário.

É recomendável manter a distribuição atualizada.

## Passo 4 — Verificação da instalação

Abra o **Prompt de Comando** ou o **PowerShell** e execute:

```bash
pdflatex --version
```

Se a instalação estiver funcionando, o terminal deverá apresentar informações sobre a versão do `pdfLaTeX`.

Se o comando não for reconhecido, consulte a seção [Problemas comuns](#problemas-comuns).

# Instalação no Linux

No Linux, uma das principais distribuições LaTeX utilizadas é a **TeX Live**.

Diferentemente do Windows, o Linux possui diferentes distribuições, como Ubuntu, Debian, Fedora e Arch Linux. Por isso, a instalação da TeX Live normalmente é feita utilizando o gerenciador de pacotes do próprio sistema.

> **Importante:** os comandos abaixo são exemplos para algumas das principais distribuições Linux. Eles não representam todas as distribuições existentes.

## Ubuntu e Debian

Em sistemas baseados em Ubuntu ou Debian, abra o terminal e execute:

```bash
sudo apt update
```

Depois, instale os principais pacotes necessários:

```bash
sudo apt install texlive-latex-recommended texlive-latex-extra texlive-fonts-recommended
```

Para trabalhar com documentos em português, também pode ser útil instalar os pacotes de idioma:

```bash
sudo apt install texlive-lang-portuguese
```

Durante a instalação, o sistema poderá solicitar a senha do usuário.

Após a conclusão, verifique a instalação:

```bash
pdflatex --version
```

Se o comando apresentar informações sobre o `pdfTeX` ou `TeX Live`, a instalação está disponível no sistema.

## Fedora

Em sistemas Fedora, a TeX Live pode ser instalada utilizando o gerenciador de pacotes `dnf`.

Abra o terminal e execute:

```bash
sudo dnf install texlive-scheme-medium
```

Depois da instalação, verifique:

```bash
pdflatex --version
```

Caso seu projeto necessite de pacotes adicionais, eles poderão ser instalados posteriormente pelo gerenciador de pacotes do sistema.

## Arch Linux

Em sistemas baseados em Arch Linux, a instalação pode ser realizada utilizando o `pacman`.

Abra o terminal e execute:

```bash
sudo pacman -S texlive-basic texlive-latex texlive-latexextra
```

Para documentos em português, também pode ser necessário instalar os pacotes de idioma disponíveis para a distribuição.

Depois, verifique:

```bash
pdflatex --version
```

## Outras distribuições Linux

Existem diversas outras distribuições Linux e diferentes formas de instalar a TeX Live.

Se sua distribuição não estiver apresentada neste tutorial, consulte a documentação oficial da distribuição ou da TeX Live para identificar os pacotes correspondentes.

O objetivo deste tutorial não é apresentar todas as possibilidades de instalação do LaTeX no Linux, mas fornecer um caminho inicial para as distribuições mais comuns.

# Verificando a instalação com um documento de teste

Depois de instalar a distribuição LaTeX, é importante verificar se ela consegue realmente compilar um documento.

Crie uma pasta para os testes. Por exemplo:

- Windows: `C:\latex-teste`
- Linux: `~/latex-teste`

Dentro dessa pasta, crie um arquivo chamado:

```text
primeiro-documento.tex
```

Adicione o seguinte conteúdo:

```latex
\documentclass{article}

\usepackage[utf8]{inputenc}

\begin{document}

\title{Meu Primeiro Documento}
\author{Seu Nome}
\date{\today}

\maketitle

\section{Introdução}

Este é meu primeiro documento em \LaTeX.

\section{Matemática}

A equação de Bhaskara é dada por:

\[
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\]

\end{document}
```

> **Observação:** em distribuições LaTeX modernas, o UTF-8 já é tratado por padrão em muitos casos. O `inputenc` foi mantido neste exemplo por ser comum em materiais introdutórios.

## Compilando no Windows

Abra o Prompt de Comando ou PowerShell e navegue até a pasta:

```bash
cd C:\latex-teste
```

Depois execute:

```bash
pdflatex primeiro-documento.tex
```

Se tudo estiver correto, será criado o arquivo:

```text
primeiro-documento.pdf
```

## Compilando no Linux

Abra o terminal e navegue até a pasta:

```bash
cd ~/latex-teste
```

Depois execute:

```bash
pdflatex primeiro-documento.tex
```

Se a compilação for concluída corretamente, será criado:

```text
primeiro-documento.pdf
```

## O que aconteceu durante a compilação?

O arquivo `.tex` contém o código-fonte do documento.

Quando você executa:

```bash
pdflatex primeiro-documento.tex
```

o `pdflatex` interpreta esse código e gera o documento final em PDF.

Além do PDF, podem ser criados arquivos auxiliares, como:

```text
.aux
.log
```

Esses arquivos são utilizados durante o processo de compilação.

# Problemas comuns

## "O sistema não reconhece o comando pdflatex"

Esse problema significa que o sistema não encontrou o programa `pdflatex`.

### Windows

Verifique se o MiKTeX foi instalado corretamente.

Primeiro:

1. Feche o Prompt de Comando ou PowerShell.
2. Abra uma nova janela do terminal.
3. Execute novamente:

```bash
pdflatex --version
```

Se o problema continuar, verifique a instalação e as configurações do MiKTeX.

### Linux

Verifique se a TeX Live foi instalada corretamente.

Em sistemas baseados em Debian ou Ubuntu, por exemplo:

```bash
sudo apt update
```

e confirme se os pacotes necessários estão instalados.

Depois execute novamente:

```bash
pdflatex --version
```

## "Missing package" ou pacote ausente

Durante a compilação, o LaTeX pode informar que determinado pacote não está disponível.

### Windows

O MiKTeX pode instalar pacotes ausentes automaticamente quando essa opção está habilitada.

Também é possível verificar e atualizar os pacotes pelo **MiKTeX Console**.

### Linux

No Linux, os pacotes normalmente são fornecidos pela instalação da TeX Live da distribuição.

Se um pacote específico estiver ausente, procure pelo pacote correspondente utilizando o gerenciador de pacotes da sua distribuição.

## O PDF não é gerado

A ausência do PDF normalmente significa que ocorreu algum erro durante a compilação.

Verifique:

1. A mensagem apresentada pelo terminal.
2. Se todas as chaves `{}` foram fechadas.
3. Se todos os ambientes foram encerrados corretamente.
4. Se os comandos LaTeX foram escritos corretamente.
5. Se os pacotes utilizados estão disponíveis.

O arquivo `.log` também pode conter informações detalhadas sobre o erro.

## Permissão negada

### Windows

Verifique se sua conta possui permissão para instalar programas.

Caso necessário, execute o instalador com privilégios administrativos.

### Linux

Alguns comandos de instalação precisam ser executados com `sudo`, por exemplo:

```bash
sudo apt install ...
```

ou:

```bash
sudo dnf install ...
```

O `sudo` permite executar o comando com as permissões necessárias para instalar pacotes no sistema.

# Resultado esperado

Após concluir este tutorial, você deverá:

- Ter uma distribuição LaTeX instalada;
- Conseguir executar `pdflatex --version`;
- Conseguir criar um arquivo `.tex`;
- Conseguir compilar um documento LaTeX;
- Obter um arquivo `.pdf` a partir do código LaTeX.

No Windows, a distribuição utilizada neste tutorial é o **MiKTeX**.

No Linux, a distribuição utilizada é a **TeX Live**.

# Próximos passos

Depois de verificar a instalação, você pode instalar um editor para facilitar a escrita dos documentos LaTeX.

Algumas opções são:

- **TeXstudio**;
- **Visual Studio Code** com uma extensão para LaTeX;
- Outros editores compatíveis com LaTeX.

Lembre-se de que o editor é apenas a ferramenta utilizada para escrever o documento. A compilação continua sendo realizada pela distribuição LaTeX instalada no computador.

Depois, continue pelos tutoriais da plataforma para aprender sobre estrutura de documentos, formatação, imagens, tabelas, equações, citações, referências e outros recursos do LaTeX.