---
titulo: "Introdução ao LaTeX"
descricao: "Entenda o que é LaTeX, como funciona a produção de documentos e como criar seu primeiro arquivo."
tipo: "tutorial"
topico: "estrutura"
dificuldade: "basico"
etapa: "iniciacao"
preRequisitos: []
tags:
  - introducao
  - primeiros-passos
  - documento
  - compilacao
---

# Introdução ao LaTeX

## Objetivos de aprendizagem

Ao concluir este tutorial, você será capaz de:

- explicar o que é LaTeX e para que ele serve;
- reconhecer as partes fundamentais de um documento;
- diferenciar o arquivo-fonte do documento PDF produzido;
- criar a estrutura de um documento simples;
- identificar o próximo passo para continuar aprendendo.

## 1. O que é LaTeX?

LaTeX é um sistema de preparação de documentos baseado em comandos. Em vez de definir manualmente a aparência de cada parágrafo, título ou equação, você escreve o conteúdo e indica sua estrutura usando comandos e ambientes.

O sistema processa essas instruções para produzir um documento formatado. Ele é especialmente útil em contextos acadêmicos e científicos, nos quais é comum trabalhar com seções, referências, tabelas, figuras e expressões matemáticas.

O LaTeX não é um editor visual como um processador de texto tradicional. Normalmente, você escreve um arquivo de texto com comandos e depois o processa usando uma distribuição TeX e uma ferramenta de edição ou compilação.

## 2. Como funciona a produção de um documento?

O fluxo básico de trabalho é:

1. Escrever o conteúdo e os comandos em um arquivo com extensão `.tex`.
2. Processar esse arquivo com uma ferramenta compatível com LaTeX.
3. Verificar o resultado produzido, normalmente um PDF.
4. Corrigir eventuais erros e ajustar o documento.
5. Repetir o processamento até obter o resultado desejado.

O arquivo `.tex` contém o código-fonte. O PDF é o documento gerado a partir desse código.

É importante distinguir essas duas coisas: editar o arquivo-fonte não modifica automaticamente um PDF já produzido. Para visualizar as alterações, é necessário processar o arquivo novamente.

## 3. Seu primeiro documento

Um documento LaTeX mínimo pode ser escrito assim:

```latex
\documentclass{article}

\begin{document}

Olá, mundo!

Este é meu primeiro documento usando LaTeX.

\end{document}
```

Salve o conteúdo em um arquivo chamado `primeiro-documento.tex`.

### Entendendo o código

- `\documentclass{article}` define a classe do documento. A classe `article` é adequada para textos curtos, artigos e documentos organizados em seções.
- `\begin{document}` marca o início do conteúdo que será apresentado no documento.
- `Olá, mundo!` é um trecho de texto comum.
- `\end{document}` indica o fim do documento.

As linhas que começam com uma barra invertida geralmente contêm comandos. As chaves delimitam argumentos de muitos desses comandos.

As linhas em branco podem ser usadas para separar parágrafos no código-fonte. Isso ajuda a organizar o texto e facilita sua leitura.

## 4. O que é o preâmbulo?

O trecho que aparece antes de `\begin{document}` é chamado de **preâmbulo**.

É nele que você define a classe do documento, carrega pacotes e configura aspectos que serão usados no restante do arquivo.

Observe este exemplo:

```latex
\documentclass{article}

\usepackage{graphicx}

\begin{document}

Meu documento pode conter texto e, com o pacote adequado,
também pode incluir imagens.

\end{document}
```

Nesse caso, `\usepackage{graphicx}` carrega um pacote utilizado para trabalhar com imagens.

Você não precisa memorizar todos os pacotes no início. O mais importante agora é reconhecer a separação entre o preâmbulo e o corpo do documento.

## 5. Como processar o arquivo?

Para transformar `primeiro-documento.tex` em PDF, você precisa de um ambiente com suporte ao LaTeX.

Esse ambiente pode incluir uma distribuição TeX e um editor ou ferramenta de compilação. A instalação e as opções disponíveis variam conforme o sistema operacional e a configuração utilizada.

Depois de configurar o ambiente:

1. Abra ou carregue o arquivo `.tex`.
2. Execute o processamento usando uma ferramenta compatível com LaTeX.
3. Consulte o PDF gerado.
4. Se houver erros, leia as mensagens apresentadas e confira o código-fonte.

A plataforma Simplificando o LaTeX é voltada ao ensino e à orientação. Os exemplos devem ser processados em uma ferramenta externa compatível; o site não executa a compilação dos documentos.

## 6. Erros comuns no início

### Esquecer de encerrar o documento

Todo documento precisa de um `\begin{document}` correspondente a um `\end{document}`.

### Não fechar as chaves

Comandos que recebem argumentos normalmente usam chaves. Por exemplo, `\documentclass{article}` precisa ter as duas chaves.

### Confundir o arquivo-fonte com o resultado

O arquivo `.tex` contém as instruções; o PDF é o resultado do processamento. Ambos têm funções diferentes.

### Esperar que todo texto seja interpretado como um comando

Palavras e frases comuns são escritas diretamente. A barra invertida é usada para iniciar comandos, como `\documentclass` e `\begin`.

## 7. Exercício prático

Crie um documento chamado `apresentacao.tex` usando a estrutura apresentada neste tutorial.

Faça as seguintes alterações:

1. Troque “Olá, mundo!” por seu próprio título ou frase de apresentação.
2. Acrescente um segundo parágrafo explicando o objetivo do documento.
3. Salve o arquivo com a extensão `.tex`.
4. Processe o arquivo em um ambiente com LaTeX.
5. Confira o PDF produzido.

### Checklist de conclusão

- [ ] Criei um arquivo `.tex`.
- [ ] Identifiquei a classe do documento.
- [ ] Reconheci o preâmbulo e o corpo.
- [ ] Incluí mais de um parágrafo.
- [ ] Consegui processar o documento ou identifiquei o que falta configurar.

## 8. Próximos passos

Depois de compreender a estrutura mínima, continue nesta ordem:

1. **Estrutura de documentos:** aprenda a organizar títulos, seções e capítulos.
2. **Formatação de texto:** conheça comandos para negrito, itálico e outras necessidades de formatação.
3. **Equações matemáticas:** aprenda a escrever expressões em modo matemático.
4. **Imagens e tabelas:** descubra como inserir e organizar elementos no documento.
5. **Citações e referências:** aprenda a documentar as fontes consultadas.
6. **Normas acadêmicas:** avance para a preparação de trabalhos acadêmicos e a aplicação de orientações relacionadas à ABNT.

O objetivo não é decorar todos os comandos de uma vez, mas entender a estrutura e aprender a consultar exemplos adequados para cada tarefa.
