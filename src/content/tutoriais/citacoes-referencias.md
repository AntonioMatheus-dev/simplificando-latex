---
titulo: "Citações e Referências Bibliográficas"
descricao: "Aprenda a citar fontes, organizar arquivos BibTeX e gerar referências bibliográficas no LaTeX."
tipo: "tutorial"
topico: "citacoes"
dificuldade: "basico"
etapa: "citacoes-referencias"
preRequisitos:
  - "Conhecer a estrutura básica de um documento LaTeX"
tags:
  - citacoes
  - referencias
  - bibliografia
  - bibtex
  - cite
---

## Objetivo de aprendizagem

Ao final deste tutorial, você será capaz de inserir citações em um texto acadêmico, cadastrar fontes em um arquivo `.bib` e gerar uma lista de referências bibliográficas automaticamente.

## Pré-requisitos

- Conhecer a estrutura básica de um documento LaTeX.
- Saber criar e compilar um documento simples.
- Ter acesso a um editor e a uma distribuição LaTeX, caso trabalhe localmente.

## Introdução

Citações e referências bibliográficas permitem identificar as fontes utilizadas em um trabalho acadêmico e reconhecer as contribuições de outros autores.

No LaTeX, é possível associar citações no texto a registros bibliográficos e gerar a lista de referências com ferramentas como o BibTeX.

Neste tutorial, utilizaremos o fluxo tradicional com `\cite{}`, `\bibliographystyle{}` e `\bibliography{}`. Outros sistemas, como `biblatex` com Biber, também são utilizados e possuem comandos próprios.

**Atenção:** o estilo `plain`, usado nos exemplos básicos, não garante conformidade com as normas ABNT. Para trabalhos acadêmicos, verifique as orientações da instituição e o modelo exigido.

## 1. Como funciona uma citação

Uma citação indica que determinada informação, ideia ou trecho foi obtido de uma fonte.

No LaTeX, o comando `\cite{}` utiliza uma chave para localizar a referência correspondente no arquivo bibliográfico.

Exemplo:

```latex
A tipografia é importante na produção de documentos
acadêmicos \cite{silva2020}.
```

Nesse exemplo, `silva2020` é a chave bibliográfica. Ela deve corresponder à chave de um registro no arquivo `.bib`.

A aparência da citação depende do estilo bibliográfico utilizado. Ela pode aparecer numerada ou em outro formato definido pelo estilo.

## 2. Criando um arquivo de referências

Crie um arquivo chamado `referencias.bib` no mesmo diretório do documento principal.

A extensão `.bib` identifica um arquivo de dados bibliográficos utilizado por ferramentas como o BibTeX.

Exemplo de conteúdo:

```bibtex
@article{silva2020,
  author  = {Silva, Joao and Santos, Maria},
  title   = {Estudo sobre a producao de documentos academicos},
  journal = {Revista Academica},
  year    = {2020},
  volume  = {10},
  number  = {2},
  pages   = {1--15}
}

@book{lima2019,
  author    = {Lima, Carlos},
  title     = {Introducao ao LaTeX},
  publisher = {Editora Universitaria},
  year      = {2019},
  address   = {Sao Paulo}
}
```

Cada registro começa com um tipo, como `@article` ou `@book`, e uma chave entre chaves, como `silva2020`.

Os campos descrevem as informações da publicação. O conjunto de campos necessários varia conforme o tipo de referência.

As informações acima são exemplos didáticos. Em um trabalho real, substitua-as pelos dados verdadeiros das fontes consultadas.

## 3. Tipos de referências bibliográficas

Alguns tipos comuns de entrada são:

| Tipo | Uso |
|---|---|
| `@article` | Artigo publicado em periódico |
| `@book` | Livro |
| `@inproceedings` | Trabalho publicado em anais de evento |
| `@mastersthesis` | Dissertação de mestrado |
| `@phdthesis` | Tese de doutorado |
| `@misc` | Outros tipos de material, conforme os campos disponíveis |

A escolha do tipo ajuda o sistema bibliográfico a interpretar os dados da publicação.

Preencha os campos com cuidado e confira nomes, títulos, ano, editora, páginas e demais informações pertinentes.

## 4. Citando diferentes fontes no texto

Depois de cadastrar as referências no arquivo `referencias.bib`, utilize as respectivas chaves no documento.

```latex
A produção de documentos acadêmicos exige atenção
à organização e à apresentação \cite{silva2020}.

Uma introdução ao sistema também pode ser encontrada
em \cite{lima2019}.
```

É possível citar mais de uma fonte no mesmo comando:

```latex
Estudos sobre o tema podem ser consultados em
\cite{silva2020,lima2019}.
```

O formato final depende do estilo bibliográfico configurado.

Se uma citação aparecer como `?` ou se uma referência não for encontrada, confira se a chave foi escrita exatamente da mesma forma no documento e no arquivo `.bib`.

## 5. Gerando a lista de referências

No final do documento, antes de `\end{document}`, adicione:

```latex
\bibliographystyle{plain}
\bibliography{referencias}
```

O comando `\bibliographystyle{plain}` escolhe um estilo bibliográfico tradicional.

O comando `\bibliography{referencias}` informa o nome do arquivo bibliográfico. Não é necessário incluir a extensão `.bib`.

Por padrão, o BibTeX inclui na lista as referências citadas no documento. Para incluir entradas que não foram citadas, existem comandos específicos, como `\nocite{*}`, mas utilize-os apenas quando forem adequados ao trabalho.

## 6. Citação direta e bloco de citação

É importante distinguir o comando de citação bibliográfica da formatação de uma citação direta.

O comando `\cite{}` identifica uma fonte. Já o ambiente `quote` apresenta um trecho destacado no texto.

Exemplo de citação em bloco:

```latex
\begin{quote}
  Trecho reproduzido fielmente da fonte consultada.
\end{quote}
```

O exemplo mostra apenas a formatação do trecho: ele não associa automaticamente o texto a uma referência bibliográfica.

Em um trabalho acadêmico, identifique a fonte conforme as regras de citação adotadas. Citações diretas podem exigir página ou outra indicação de localização, além de formatação específica. Consulte as normas e as orientações da sua instituição.

Não utilize texto fictício como se fosse uma citação real. Trechos reproduzidos devem corresponder à fonte consultada.

## 7. Exemplo completo

Organize os arquivos desta maneira:

```text
meu-projeto/
├── documento.tex
└── referencias.bib
```

No arquivo `documento.tex`, coloque:

```latex
\documentclass[12pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}

\title{Exemplo de Citações e Referências}
\author{Nome do Autor}
\date{\today}

\begin{document}

\maketitle

\section{Introdução}

A organização de documentos acadêmicos envolve
cuidados com a apresentação e as fontes consultadas
\cite{silva2020}.

Para conhecer uma introdução ao tema, consulte
também \cite{lima2019}.

\section{Considerações finais}

As referências bibliográficas permitem identificar
as fontes utilizadas na elaboração do trabalho.

\bibliographystyle{plain}
\bibliography{referencias}

\end{document}
```

Salve os registros apresentados anteriormente no arquivo `referencias.bib`.

### Como compilar com BibTeX

Em um ambiente local que disponha de `pdflatex` e `bibtex`, o fluxo tradicional é:

```bash
pdflatex documento.tex
bibtex documento
pdflatex documento.tex
pdflatex documento.tex
```

A primeira compilação gera informações auxiliares. O BibTeX processa os registros bibliográficos, e as compilações seguintes atualizam as citações e a lista de referências.

Em editores online, o processo geralmente é gerenciado pelo próprio editor, mas o método depende da plataforma e da configuração do projeto.

## 8. Erros comuns

- **Chave inexistente:** confirme se a chave de `\cite{}` corresponde exatamente à chave do registro no arquivo `.bib`.
- **Arquivo bibliográfico não encontrado:** verifique o nome e o diretório de `referencias.bib`.
- **Referências ausentes:** confira se a bibliografia foi declarada antes de `\end{document}` e se o BibTeX foi executado.
- **Citação exibindo `?`:** execute novamente as etapas de compilação e verifique as chaves.
- **Campos incompletos:** confira os dados obrigatórios ou relevantes para o tipo de publicação.
- **Formato diferente do esperado:** revise o estilo bibliográfico configurado.
- **Normas ABNT não atendidas:** o estilo `plain` é apenas um exemplo; utilize o sistema ou modelo bibliográfico indicado pela instituição.

## 9. Exercício prático

Crie um documento acadêmico simples com as seguintes características:

1. Um arquivo `referencias.bib` com um registro de artigo e outro de livro.
2. Pelo menos duas citações no corpo do texto.
3. Uma seção de introdução e outra de considerações finais.
4. Uma lista de referências gerada automaticamente.
5. Uma verificação dos dados bibliográficos e das chaves utilizadas.

Utilize fontes reais que você tenha consultado e registre os dados bibliográficos corretamente.

### Checklist de verificação

- [ ] O arquivo `.bib` está no diretório correto.
- [ ] Cada referência possui uma chave exclusiva.
- [ ] As citações utilizam as chaves corretas.
- [ ] A lista de referências aparece no PDF.
- [ ] As informações bibliográficas correspondem às fontes consultadas.
- [ ] O estilo utilizado é compatível com as orientações do trabalho.

## Próximos passos

Depois de aprender o fluxo básico de citações e referências, avance para o conteúdo sobre normas ABNT e modelos acadêmicos. Esses recursos ajudam a escolher a configuração bibliográfica apropriada para cada instituição e tipo de trabalho.