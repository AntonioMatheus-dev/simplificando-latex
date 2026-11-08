# Contexto do Projeto

## Projeto

Simplificando o LaTeX.

## Estado atual do sistema

O código atual já representa a implementação do MVP como uma aplicação web estática em Astro, com foco educacional e sem backend.

### Stack atual

- Astro 7 com geração estática.
- TypeScript em modo estrito.
- Astro Content Collections com conteúdo em Markdown.
- Zod para validação dos metadados das coleções.
- Shiki para destaque de sintaxe de LaTeX/TeX.
- Busca sem backend, feita no cliente a partir de um índice JSON gerado no build.
- CSS manual em layouts, componentes e estilos globais; não há Tailwind ativo no projeto.

### Estrutura funcional implementada

A plataforma já entrega:

- página inicial com navegação por coleções;
- navegação por tópicos;
- páginas de listagem e detalhe para tutoriais, roteiros, exemplos, templates e erros;
- busca por palavras-chave no cabeçalho;
- filtros por tópico, tipo de trabalho, dificuldade e etapa;
- páginas de template com prévia e download do arquivo `.tex`;
- orientações de instalação para Windows, Ubuntu/Debian, Fedora e Arch Linux;
- destaque de sintaxe e botão de cópia para blocos de código;
- organização por coleções de conteúdo e metadados em português.

### Conteúdo atual disponível

As coleções implementadas são:

- tutoriais;
- roteiros;
- exemplos;
- templates;
- erros.

O modelo atual está definido em `src/content.config.ts`, com as propriedades principais:

- `titulo`
- `descricao`
- `tipo`
- `topico`
- `tipoTrabalho` (opcional)
- `dificuldade` (opcional)
- `etapa` (opcional)
- `preRequisitos` (opcional)
- `tags` (opcional)
- `arquivo` para templates
- `mensagemErro`, `causa`, `comoCorrigir` e campos relacionados para erros

### Arquitetura do sistema

A plataforma é de leitura pública e não implementa autenticação, painel administrativo, banco de dados ou backend de aplicação.

As rotas são estáticas e o conteúdo é servido como site gerado em build. O fluxo principal é:

1. o conteúdo em Markdown fica em `src/content/*`;
2. as coleções são validadas por schemas Zod;
3. o Astro gera as páginas estáticas;
4. um índice JSON de busca é produzido no build;
5. o usuário navega e filtra o conteúdo no frontend.

## Problema

Estudantes iniciantes podem encontrar dificuldades durante o aprendizado do LaTeX, especialmente pela dispersão de materiais e pela ausência de uma sequência organizada de aprendizagem.

## Solução implementada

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

A plataforma é totalmente pública, sem sistema de login ou autenticação no MVP (ADR-0002).

## Público-alvo

Estudantes de graduação, inicialmente do IFPI Campus Picos.

## Processo de requisitos

As funcionalidades não devem ser inventadas pelo agente.

Os requisitos devem ser derivados das evidências obtidas no questionário inicial com os estudantes.

## Validação atual

A validação técnica já executada no repositório inclui:

- [x] `npm run build` — concluído com sucesso;
- [x] `npx --no-install tsc --noEmit` — concluído sem diagnósticos;
- [ ] testes automatizados — não há suíte configurada no `package.json`;
- [ ] testes de uso com estudantes e aplicação do SUS — ainda previstos para validação do produto.

## Checklist de estado do projeto

Este checklist representa o estado real do código do repositório e não o scaffold inicial.

- [x] Astro com geração estática e TypeScript estrito.
- [x] Coleções de conteúdo: tutoriais, roteiros, exemplos, templates e erros.
- [x] Página inicial e navegação por tópicos.
- [x] Listas e páginas de detalhe por slug para as cinco coleções.
- [x] Busca no cabeçalho usando índice JSON gerado no build, sem backend.
- [x] Busca inclui tutoriais, roteiros, exemplos, templates e erros.
- [x] Filtros secundários por tipo de trabalho, dificuldade e etapa em `/topicos`.
- [x] Prévia do arquivo `.tex` e download nas páginas de template.
- [x] Orientação de instalação para Windows, Ubuntu/Debian, Fedora e Arch Linux.
- [x] Realce de sintaxe LaTeX/TeX configurado por Shiki.
- [x] Botão de cópia dos blocos de código renderizados pelo Shiki.
- [ ] Testes automatizados de comportamento.
- [ ] Testes de uso com estudantes e aplicação do SUS.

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

## Conclusão

O checklist atual já reflete o sistema real do repositório. O que precisa ser ajustado é o contexto documental: `CONTEXT.md` foi atualizado para descrever o código e a arquitetura que já existem, em vez de manter a visão inicial do escopo do projeto.
