---
titulo: "Guia de Instalação do LaTeX no Windows e Linux"
descricao: "Aprenda a instalar uma distribuição LaTeX no Windows ou Linux, configurar o ambiente e verificar se a compilação de documentos está funcionando."
tipo: "tutorial"
topico: "instalacao-configuracao"
dificuldade: "basico"
etapa: "iniciacao"
preRequisitos:
  - "Computador com Windows ou Linux"
  - "Conexão com a internet"
  - "Espaço livre em disco para a instalação"
tags:
  - instalacao
  - latex
  - miktex
  - tex-live
  - windows
  - linux
  - configuracao
  - compilacao
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de instalar uma distribuição LaTeX, verificar se ela está funcionando e compilar um documento simples em PDF.

## 1. Entendendo o que precisa ser instalado

Para criar documentos com LaTeX no computador, você precisa de uma **distribuição LaTeX**. Ela fornece os programas, pacotes e ferramentas necessários para transformar um arquivo `.tex` em um documento, normalmente um PDF.

É importante distinguir três conceitos:

- **LaTeX:** sistema utilizado para preparar e formatar documentos.
- **Distribuição LaTeX:** conjunto de programas e pacotes necessários para utilizar o LaTeX, como MiKTeX e TeX Live.
- **Editor:** programa que facilita a escrita e a organização dos arquivos `.tex`, como TeXstudio ou Visual Studio Code.

Neste tutorial, utilizaremos o MiKTeX no Windows e a TeX Live no Linux. Existem outras opções, mas essas duas são suficientes para começar.

## 2. Antes de começar

Confira se você possui:

- Um computador com Windows ou Linux.
- Conexão com a internet.
- Espaço livre em disco, pois uma distribuição LaTeX pode ocupar vários gigabytes, dependendo dos pacotes instalados.
- Permissão para instalar programas, quando necessária.

**Importante:** os passos de instalação variam conforme o sistema operacional e a distribuição Linux. Se estiver usando um computador de uma instituição, talvez seja necessário solicitar autorização ao responsável pelo equipamento.

# Instalação no Windows

## 3. Instalando o MiKTeX

No Windows, utilizaremos o [MiKTeX](https://miktex.org/), uma distribuição LaTeX que permite instalar pacotes adicionais quando necessário.

### Passo 1 — Baixar o instalador

1. Acesse o [site oficial do MiKTeX](https://miktex.org/download).
2. Localize o instalador para Windows.
3. Baixe a versão compatível com seu computador.

Baixe o instalador diretamente do site oficial para evitar arquivos de origem desconhecida.

### Passo 2 — Executar a instalação

1. Abra o arquivo baixado.
2. Leia e aceite os termos de licença, se concordar.
3. Escolha entre uma instalação para seu usuário ou para todos os usuários, conforme as opções disponíveis e suas permissões.
4. Mantenha o diretório padrão, caso não tenha um motivo específico para alterá-lo.
5. Configure a instalação de pacotes ausentes. A opção de perguntar antes de instalar permite confirmar cada solicitação; a instalação automática também pode ser habilitada.
6. Prossiga até a conclusão.

Os nomes e a ordem das telas podem mudar conforme a versão do instalador.

### Passo 3 — Atualizar o MiKTeX

Após a instalação:

1. Abra o **MiKTeX Console** pelo menu Iniciar.
2. Acesse a área de atualizações.
3. Procure atualizações disponíveis.
4. Instale as atualizações recomendadas.

Consulte também as instruções oficiais de [gerenciamento do MiKTeX Console](https://miktex.org/howto/miktex-console).

### Passo 4 — Verificar a instalação

Abra o Prompt de Comando ou o PowerShell e execute:

```powershell
pdflatex --version
```

Se a instalação estiver acessível pelo terminal, serão exibidas informações sobre a versão do programa.

Se aparecer uma mensagem indicando que o comando não foi reconhecido, consulte a seção [Problemas comuns](#problemas-comuns).

# Instalação no Linux

## 4. Instalando a TeX Live

A TeX Live é uma distribuição LaTeX utilizada em diferentes sistemas operacionais. No Linux, uma forma comum de instalá-la é pelo gerenciador de pacotes da própria distribuição.

Os comandos a seguir são exemplos para sistemas específicos. Antes de executar qualquer comando, confirme qual distribuição Linux você utiliza.

### Ubuntu e Debian

Abra o terminal e atualize a lista de pacotes:

```bash
sudo apt update
```

Em seguida, instale um conjunto de pacotes adequado para começar:

```bash
sudo apt install texlive-latex-recommended texlive-latex-extra texlive-fonts-recommended texlive-lang-portuguese
```

O comando instala componentes do LaTeX, pacotes adicionais, fontes e suporte ao português. O espaço ocupado pode ser considerável, e a quantidade instalada depende das dependências do sistema.

Durante a instalação, pode ser solicitada a senha do usuário. Ao digitá-la no terminal, os caracteres normalmente não aparecem na tela.

Quando o processo terminar, verifique a instalação:

```bash
pdflatex --version
```

### Fedora

No Fedora, instale o esquema médio da TeX Live pelo `dnf`:

```bash
sudo dnf install texlive-scheme-medium
```

Confirme que o executável está disponível:

```bash
pdflatex --version
```

O nome e a disponibilidade dos esquemas podem variar conforme a versão do Fedora. Consulte os [pacotes oficiais do Fedora para TeX Live](https://packages.fedoraproject.org/search?query=texlive-scheme-medium) caso o gerenciador não encontre o pacote.

### Arch Linux

No Arch Linux, instale os pacotes TeX Live pelos repositórios oficiais:

```bash
sudo pacman -S texlive-latex texlive-latexrecommended texlive-latexextra texlive-fontsrecommended texlive-lang
```

Depois, confirme que o `pdflatex` está disponível:

```bash
pdflatex --version
```

O Arch Linux organiza a TeX Live em pacotes separados e pode atualizar essa divisão. Confira a seção de [TeX Live na ArchWiki](https://wiki.archlinux.org/title/TeX_Live) se os nomes dos pacotes mudarem.

### Outras distribuições Linux

Para distribuições não listadas, consulte a documentação oficial do sistema e procure pelos pacotes da TeX Live que fornecem `pdflatex`, suporte a LaTeX e idiomas. A [documentação oficial da TeX Live](https://tug.org/texlive/doc.html) também descreve as opções de instalação.

**Atenção:** quando a TeX Live é instalada pelos repositórios do sistema, as atualizações normalmente são administradas pelo próprio gerenciador de pacotes da distribuição. Evite misturar métodos de instalação e atualização sem compreender as diferenças.

# Testando a instalação

## 5. Criando um documento de teste

Depois de instalar a distribuição, vamos verificar se ela consegue compilar um arquivo LaTeX.

Crie uma pasta chamada `latex-teste`. Você pode criá-la pelo gerenciador de arquivos ou pelo terminal.

No Linux, por exemplo:

```bash
mkdir -p ~/latex-teste
cd ~/latex-teste
```

No PowerShell do Windows, você pode utilizar:

```powershell
New-Item -ItemType Directory -Force "$HOME\latex-teste"
Set-Location "$HOME\latex-teste"
```

Dentro dessa pasta, crie um arquivo chamado `primeiro-documento.tex` e adicione o conteúdo abaixo:

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}
\usepackage{amsmath}

\title{Meu Primeiro Documento}
\author{Seu Nome}
\date{\today}

\begin{document}

\maketitle

\section{Introdução}

Este é meu primeiro documento em \LaTeX.

\section{Matemática}

A fórmula de Bhaskara pode ser escrita como:

\[
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
\]

\end{document}
```

O exemplo utiliza o pacote `amsmath` para recursos matemáticos. Em distribuições modernas, não é necessário adicionar `inputenc` apenas para habilitar a entrada de texto UTF-8 na configuração usual com pdfLaTeX.

## 6. Compilando o documento no Windows

Se você estiver utilizando o PowerShell e tiver seguido o caminho indicado anteriormente, execute:

```powershell
pdflatex primeiro-documento.tex
```

Se o terminal não estiver na pasta do arquivo, navegue até ela antes de executar o comando.

## 7. Compilando o documento no Linux

Abra o terminal e entre na pasta de testes:

```bash
cd ~/latex-teste
```

Execute a compilação:

```bash
pdflatex primeiro-documento.tex
```

Nos dois sistemas, se a compilação terminar corretamente, será criado o arquivo `primeiro-documento.pdf` na mesma pasta.

Abra o PDF e confira se o título, os textos, as seções e a fórmula matemática aparecem corretamente.

## 8. Entendendo os arquivos gerados

Durante a compilação, o LaTeX utiliza o conteúdo do arquivo `.tex` para produzir o PDF. Também podem ser gerados arquivos auxiliares, como:

- `.aux`: armazena informações auxiliares utilizadas durante a compilação.
- `.log`: registra mensagens, avisos e erros do processo.

Esses arquivos são normais e podem ser úteis para investigar problemas. Não os confunda com o documento PDF final.

# Problemas comuns

## 9. O terminal não reconhece `pdflatex`

Essa mensagem geralmente indica que o programa não foi encontrado pelo terminal.

### No Windows

1. Confirme se o MiKTeX foi instalado.
2. Feche o terminal e abra uma nova janela.
3. Execute novamente `pdflatex --version`.
4. Se o erro continuar, consulte a configuração da instalação do MiKTeX e verifique se os executáveis estão acessíveis pelo `PATH`.

### No Linux

1. Confirme se os pacotes necessários foram instalados.
2. Verifique se o gerenciador de pacotes concluiu a instalação sem erros.
3. Execute novamente `pdflatex --version`.
4. Se o comando continuar indisponível, consulte a documentação da distribuição utilizada.

## 10. O LaTeX informa que um pacote está ausente

Uma mensagem de pacote ausente indica que o documento depende de um componente que não está disponível na instalação atual.

- **MiKTeX:** verifique a configuração de instalação automática e utilize o MiKTeX Console para gerenciar pacotes e atualizações.
- **TeX Live instalada pelo Linux:** procure o pacote correspondente no gerenciador de pacotes da distribuição e instale-o conforme a documentação do sistema.

Não instale arquivos de pacotes desconhecidos encontrados aleatoriamente na internet.

## 11. O PDF não foi gerado

Se o PDF não aparecer, examine as mensagens exibidas durante a compilação e o arquivo `.log`.

Verifique:

1. Se o arquivo `.tex` existe na pasta atual.
2. Se os comandos foram escritos corretamente.
3. Se todas as chaves `{}` estão fechadas.
4. Se os ambientes iniciados com `\begin{...}` foram encerrados com `\end{...}`.
5. Se os pacotes utilizados estão disponíveis.
6. Se ocorreu algum erro antes da conclusão da compilação.

Avisos nem sempre impedem a geração do PDF, mas erros de compilação precisam ser investigados.

## 12. Escolhendo um editor

Depois de instalar e testar a distribuição, você pode escolher um editor para facilitar a escrita dos documentos.

Algumas opções são:

- **TeXstudio:** editor voltado à produção de documentos LaTeX.
- **Visual Studio Code:** editor de código que pode ser configurado para trabalhar com LaTeX por meio de extensões.

O editor e a distribuição são componentes diferentes. Instalar um editor, por si só, não garante que o computador tenha todas as ferramentas necessárias para compilar documentos localmente.

## Checklist final

- [ ] Instalei uma distribuição LaTeX compatível com meu sistema.
- [ ] Atualizei a instalação quando necessário.
- [ ] O comando `pdflatex --version` funciona no terminal.
- [ ] Criei o arquivo `primeiro-documento.tex`.
- [ ] Compilei o documento sem erros que impeçam a geração do PDF.
- [ ] Abri o PDF e conferi o resultado.

## Próximos passos

Com o ambiente instalado e funcionando, você pode avançar para os tutoriais de estrutura de documentos, formatação de texto, equações, imagens, tabelas e referências bibliográficas.