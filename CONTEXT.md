# Contexto do Projeto

## Projeto

Simplificando o LaTeX.

## Problema

Estudantes iniciantes podem encontrar dificuldades durante o aprendizado do LaTeX, especialmente pela dispersão de materiais e pela ausência de uma sequência organizada de aprendizagem.

## Solução proposta

Desenvolver uma plataforma web educacional que centralize:

- tutoriais;
- roteiros práticos;
- exemplos de código;
- templates;
- conteúdos organizados por tópicos.

## Importante

A plataforma não pretende substituir editores como Overleaf.

O foco é educacional.

Não faz parte do escopo atual a compilação de documentos LaTeX diretamente na plataforma (ADR-0001).

Exemplos de código poderão utilizar destaque de sintaxe e explicações didáticas.

A plataforma será totalmente pública, sem sistema de login ou autenticação no MVP (ADR-0002).

## Público-alvo

Estudantes de graduação, inicialmente do IFPI Campus Picos.

## Processo de requisitos

As funcionalidades não devem ser inventadas pelo agente.

Os requisitos devem ser derivados das evidências obtidas no questionário inicial com os estudantes.

## Validação

Após o desenvolvimento, serão realizados testes de uso e aplicado o System Usability Scale (SUS).

## Language

**Tutorial**:
Conteúdo educacional que guia o estudante em aprendizagem progressiva, com objetivo de aprendizagem, explicações conceituais, exemplos progressivos e exercícios.
_Avoid_: aula, módulo

**Roteiro**:
Conteúdo educacional que orienta o estudante na execução de uma tarefa específica, com pré-requisitos, sequência de tarefas, checklist e resultado esperado.
_Avoid_: passo a passo, instrução

**Exemplo**:
Bloco de código LaTeX com seção de explicação separada, descrevendo os comandos utilizados.
_Avoid_: snippet, trecho

**Template**:
Modelo de documento acadêmico em LaTeX com estrutura pronta, comentários explicativos e orientações de uso. Disponibilizado para download.
_Avoid_: modelo, formulário

**Tópico**:
Taxonomia principal de classificação dos conteúdos. Valores: estrutura, formatacao, imagens, tabelas, equacoes, citacoes, referencias, normas-abnt, erros, instalacao-configuracao.
_Avoid_: categoria, assunto

**Tipo de trabalho**:
Filtro secundário de classificação. Valores: tcc, artigo, trabalho-disciplina, relatorio, apresentacao, geral.
_Avoid_: tipo de documento, natureza

**Dificuldade**:
Filtro secundário de classificação com três níveis: basico, intermediario, avancado.
_Avoid_: nível, grau

**Etapa**:
Filtro secundário de classificação que indica o momento da elaboração do trabalho. Valores: iniciacao, estruturacao, formatacao, elementos, citacoes-referencias, revisao, finalizacao.
_Avoid_: fase, estágio