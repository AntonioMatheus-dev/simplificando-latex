# Documentação Completa do Projeto

## Sumário

1. [Visão Geral](#visão-geral)
2. [Estrutura do Projeto](#estrutura-do-projeto)
3. [Stack Tecnológica](#stack-tecnológica)
4. [Content Collections](#content-collections)
5. [Esquema de Dados](#esquema-de-dados)
6. [Páginas e Rotas](#páginas-e-rotas)
7. [Componentes](#componentes)
8. [Integrações](#integrações)
9. [Busca Estática](#busca-estática)
10. [Syntax Highlighting e Copy Button](#syntax-highlighting-e-copy-button)
11. [Templates e Download](#templates-e-download)
12. [Guia de Erros](#guia-de-erros)
13. [Como Adicionar Conteúdo](#como-adicionar-conteúdo)
14. [Comandos Disponíveis](#comandos-disponíveis)
15. [Decisões Arquiteturais (ADRs)](#decisões-arquiteturais)
16. [Troubleshooting](#troubleshooting)

---

## Visão Geral

**Simplificando o LaTeX** é uma plataforma web educacional para ajudar estudantes do IFPI Campus Picos a aprender LaTeX. A plataforma centraliza tutoriais, roteiros, exemplos, templates e um guia de erros.

### Características

- **Estática**: Sem backend, banco de dados ou login
- **Educacional**: Foco em ensino, não em compilação de LaTeX
- **Pública**: Acessível para qualquer pessoa
- **Progressiva**: Conteúdo organizado do básico ao avançado

---

## Estrutura do Projeto

```
simplificando-latex/
├── src/
│   ├── components/          # Componentes Astro
│   │   ├── content/         # Cards de conteúdo
│   │   ├── navigation/      # Header
│   │   └── ui/              # Search, CopyButton
│   ├── content/             # Conteúdo educacional (Markdown)
│   │   ├── tutoriais/       # Tutoriais (.md)
│   │   ├── roteiros/        # Roteiros (.md)
│   │   ├── exemplos/        # Exemplos de código (.md)
│   │   ├── templates/       # Templates (.md)
│   │   └── erros/           # Erros comuns (.md)
│   ├── integrations/        # Plugins customizados
│   ├── layouts/             # Layouts de página
│   ├── pages/               # Rotas e páginas
│   └── content.config.ts    # Schema das Content Collections
├── public/
│   └── templates/           # Arquivos .tex para download
├── docs/
│   ├── adr/                 # Architecture Decision Records
│   └── requisitos/          # Requisitos funcionais
├── astro.config.mjs         # Configuração do Astro
├── tsconfig.json            # Configuração TypeScript
└── package.json             # Dependências
```

---

## Stack Tecnológica

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| Astro | `^7.2.1` (package.json) | Framework e geração estática |
| TypeScript | `^5.3.3` (package.json) | Tipagem estática |
| `@astrojs/mdx` | `^7.0.5` (package.json) | Suporte a MDX |
| `@astrojs/sitemap` | `^3.1.1` (package.json) | Geração de sitemap |
| Shiki | Integrado ao Astro | Destaque de sintaxe |
| Zod | Usado pelo Astro Content | Validação dos schemas |

Os valores com `^` são as faixas declaradas no manifesto, não necessariamente as versões instaladas no ambiente.

---

## Content Collections

As Content Collections são a forma do Astro organizar conteúdo Markdown. Cada collection é uma pasta em `src/content/`.

### Collections existentes

| Collection | Pasta | Descrição |
|------------|-------|-----------|
| `tutoriais` | `src/content/tutoriais/` | Tutoriais educacionais |
| `roteiros` | `src/content/roteiros/` | Roteiros práticos |
| `exemplos` | `src/content/exemplos/` | Exemplos de código |
| `templates` | `src/content/templates/` | Modelos para download |
| `erros` | `src/content/erros/` | Erros comuns |

### Como funcionam

1. Você cria um arquivo `.md` na pasta da collection
2. O Astro carrega automaticamente durante o build
3. As páginas dinâmicas (`[slug].astro`) geram uma página para cada arquivo
4. A listagem mostra todos os conteúdos daquela collection

---

## Esquema de Dados

Definido em `src/content.config.ts`. Usa Zod para validação.

### Schema base (todos os tipos)

```typescript
{
  titulo: string;           // Obrigatório
  descricao: string;        // Obrigatório
  tipo: 'tutorial' | 'roteiro' | 'exemplo' | 'template' | 'erro';
  topico: 'estrutura' | 'formatacao' | 'imagens' | 'tabelas' | 
          'equacoes' | 'citacoes' | 'referencias' | 'normas-abnt' | 
          'erros' | 'instalacao-configuracao';
  tipoTrabalho?: 'tcc' | 'artigo' | 'trabalho-disciplina' | 
                 'relatorio' | 'apresentacao' | 'geral';
  dificuldade?: 'basico' | 'intermediario' | 'avancado';
  etapa?: 'iniciacao' | 'estruturacao' | 'formatacao' | 'elementos' | 
          'citacoes-referencias' | 'revisao' | 'finalizacao';
  preRequisitos?: string[];
  tags?: string[];
}
```

### Campos extras por tipo

**Templates** (adiciona):
```typescript
{
  arquivo?: string;  // Nome do arquivo .tex em public/templates/
}
```

**Erros** (adiciona):
```typescript
{
  mensagemErro: string;      // Mensagem de erro do LaTeX
  causa: string;              // Causa provável
  comoCorrigir: string;       // Orientação de correção
  exemploProblematico?: string;  // Código com erro
  exemploCorrigido?: string;     // Código corrigido
  observacoes?: string;       // Dicas adicionais
}
```

---

## Páginas e Rotas

### Rotas estáticas

| Rota | Arquivo | Descrição |
|------|---------|-----------|
| `/` | `src/pages/index.astro` | Página inicial |
| `/topicos` | `src/pages/topicos/index.astro` | Lista de tópicos |
| `/topicos/[slug]` | `src/pages/topicos/[slug].astro` | Conteúdos de um tópico |
| `/tutoriais` | `src/pages/tutoriais/index.astro` | Lista de tutoriais |
| `/tutoriais/[slug]` | `src/pages/tutoriais/[slug].astro` | Detalhe do tutorial |
| `/roteiros` | `src/pages/roteiros/index.astro` | Lista de roteiros |
| `/roteiros/[slug]` | `src/pages/roteiros/[slug].astro` | Detalhe do roteiro |
| `/exemplos` | `src/pages/exemplos/index.astro` | Lista de exemplos |
| `/exemplos/[slug]` | `src/pages/exemplos/[slug].astro` | Detalhe do exemplo |
| `/templates` | `src/pages/templates/index.astro` | Lista de templates |
| `/templates/[slug]` | `src/pages/templates/[slug].astro` | Detalhe + download |
| `/erros` | `src/pages/erros/index.astro` | Lista de erros |
| `/erros/[slug]` | `src/pages/erros/[slug].astro` | Detalhe do erro |

### Como as rotas dinâmicas funcionam

Arquivos `[slug].astro` usam `getStaticPaths()` para gerar páginas:

```typescript
export async function getStaticPaths() {
  const items = await getCollection('tutoriais');
  return items.map((item) => ({
    params: { slug: item.id },
    props: { item },
  }));
}
```

O `item.id` é o nome do arquivo `.md` sem extensão.

---

## Componentes

### `Header.astro`
- Logo e navegação principal
- Links: Tópicos, Tutoriais, Roteiros, Exemplos, Templates, Erros
- Integra o componente Search

### `Search.astro`
- Campo de busca com dropdown de resultados
- Busca no `search-index.json` (gerado no build)
- Normaliza texto (remove acentos, minúsculas)
- Aceita consultas com vários termos e ordena resultados por relevância, título, descrição e metadados (tipo, tópico, tipo de trabalho, dificuldade, etapa e tags)
- Exibe até oito resultados e mensagens acessíveis de estado vazio/erro

### `CopyButton.astro`
- Botão "Copiar" em todos os blocos `<pre class="astro-code">`
- Usa Clipboard API do navegador
- Feedback visual: "Copiado!" por 2 segundos

### `BaseLayout.astro`
- Layout base de todas as páginas
- Inclui Header, CopyButton e slot de conteúdo

### `TutorialCard.astro`, etc.
- Cards para listagens de conteúdo

---

## Integrações

### `search-index.ts`
Plugin customizado que roda após o build:

1. Percorre recursivamente os `.md` nas collections `tutoriais`, `roteiros`, `exemplos`, `templates` e `erros`
2. Extrai título, descrição, tipo, tópico, tipo de trabalho, dificuldade, etapa e tags do frontmatter
3. Gera `dist/search-index.json`
4. `Search.astro` carrega o JSON no navegador e pesquisa em memória

O parser do índice é intencionalmente simples; mantenha o formato de frontmatter suportado ou adapte o parser junto com qualquer mudança nesse formato.

### Shiki (Syntax Highlighting)
Configurado em `astro.config.mjs`:

```javascript
markdown: {
  shikiConfig: {
    theme: 'github-dark',
    langs: ['latex', 'tex'],
  },
}
```

Qualquer bloco ` ```latex ` ou ` ```tex ` recebe destaque automático.

---

## Busca Estática

### Fluxo completo

```
Build time:
  search-index.ts → lê .md → gera search-index.json

Runtime (client):
  Search.astro → carrega search-index.json → indexa em memória
  Usuário digita → normaliza → calcula score → mostra resultados
```

Os metadados indexados incluem as classificações usadas nos filtros secundários. O índice abrange também os conteúdos da collection `erros`.

### Como adicionar campos à busca

Edite `search-index.ts`:
1. Adicione o campo na interface `SearchItem`
2. Extraia o campo do frontmatter em `parseFrontmatter()`
3. Inclua no JSON gerado

Edite `Search.astro`:
1. Adicione na interface `SearchItem`
2. Use no `calculateScore()` se quiser pesquisar por ele
3. Renderize no `renderResult()`

---

## Syntax Highlighting e Copy Button

### Syntax Highlighting

- Configurado via Shiki no `astro.config.mjs`
- Tema: `github-dark`
- Linguagens: `latex`, `tex`
- Automático: qualquer bloco ` ```latex ` recebe destaque

### Copy Button

- `CopyButton.astro` roda em todas as páginas (via BaseLayout)
- Encontra todos os `<pre class="astro-code">`
- Envelopa cada um em um wrapper com botão
- Usa `navigator.clipboard.writeText()` para copiar
- Feedback visual com classe `.copied`

---

## Templates e Download

### Estrutura

1. Arquivo `.md` em `src/content/templates/` (descrição do template)
2. Arquivo `.tex` em `public/templates/` (arquivo real para download)
3. Campo `arquivo` no frontmatter liga os dois
4. A página de detalhe mostra uma prévia do texto `.tex` e oferece o download

O conteúdo da prévia é exibido como texto, sem compilar o documento LaTeX no site.

### Fluxo de download

```
template-tcc.md (frontmatter: arquivo: "template-tcc.tex")
       ↓
/templates/template-tcc/ (página de detalhe)
       ↓
Botão: <a href="/templates/template-tcc.tex" download>
       ↓
Navegador baixa o arquivo .tex
```

### Como adicionar um novo template

1. Crie `public/templates/meu-template.tex`
2. Crie `src/content/templates/meu-template.md` com `arquivo: "meu-template.tex"`
3. Pronto! A listagem e a página de detalhe são geradas automaticamente

---

## Guia de Erros

### Estrutura de cada erro

```yaml
---
titulo: "Nome do Erro"
descricao: "Descrição curta"
mensagemErro: "Mensagem exata do LaTeX"
tipo: "erro"
topico: "erros"
causa: "Por que acontece"
comoCorrigir: "Como resolver"
exemploProblematico: "Código com erro"    # opcional
exemploCorrigido: "Código corrigido"      # opcional
observacoes: "Dicas adicionais"           # opcional
tags: ["tag1", "tag2"]
---
```

### Funcionalidades

- Listagem com busca por texto (título, mensagem, causa, tags)
- Página de detalhe com seções organizadas
- Exemplos de código com syntax highlighting
- Destaque visual para mensagem de erro e exemplo corrigido

---

## Como Adicionar Conteúdo

### Tutorial

1. Crie `src/content/tutoriais/meu-tutorial.md`
2. Preencha o frontmatter:

```yaml
---
titulo: "Título do Tutorial"
descricao: "Descrição curta"
tipo: "tutorial"
topico: "estrutura"
dificuldade: "basico"
etapa: "iniciacao"
tags: ["tag1", "tag2"]
preRequisitos: ["Pré-requisito 1"]
---
```

3. Escreva o conteúdo em Markdown
4. Compile com `npm run build`
5. A página é gerada automaticamente em `/tutoriais/meu-tutorial`

### Roteiro

Mesmo processo, mas em `src/content/roteiros/` com `tipo: "roteiro"`.

### Exemplo

Mesmo processo, mas em `src/content/exemplos/` com `tipo: "exemplo"`.

### Erro

1. Crie em `src/content/erros/meu-erro.md`
2. Use `tipo: "erro"` e inclua os campos extras (`mensagemErro`, `causa`, `comoCorrigir`)

### Regras

- Use apenas valores definidos no schema para `topico`, `tipo`, `dificuldade`, etc.
- `titulo` e `descricao` são obrigatórios
- `tags` ajudam na busca
- Não crie tipos novos sem alterar o schema

---

## Comandos Disponíveis

```bash
# Desenvolvimento (com hot reload)
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Type check
npx tsc --noEmit

# Gerar sitemap (automático no build)
# Configurado via @astrojs/sitemap
```

### O que cada comando faz

| Comando | Função |
|---------|--------|
| `npm run dev` | Inicia servidor de desenvolvimento na porta 4321 |
| `npm run build` | Gera site estático em `dist/` |
| `npm run preview` | Pré-visualiza o build localmente |
| `npx tsc --noEmit` | Verifica erros de tipo sem gerar arquivos |

---

## Decisões Arquiteturais

### ADR-0001: Compilação LaTeX fora do escopo
- A plataforma NÃO compila LaTeX
- Foco em ensino, não em execução

### ADR-0002: Plataforma pública sem autenticação
- Sem login, sem banco de dados
- Conteúdo público e acessível

### ADR-0003: Templates simples no MVP
- 3 templates: TCC, artigo, trabalho de disciplina
- Download de arquivo `.tex` real

### ADR-0004: Organização por tópico
- Tópico é a taxonomia principal
- TipoTrabalho, dificuldade e etapa são filtros secundários

### ADR-0005: Busca estática no cliente
- Índice gerado no build (`search-index.json`)
- Busca via JavaScript vanilla no browser
- Sem backend ou serviços externos

### ADR-0009: Orientação sobre erros (formato misto)
- Lista de erros comuns como referência rápida
- Orientações contextualizadas nos tutoriais

### ADR-0010: Instalação do LaTeX no MVP
- Windows: MiKTeX
- Linux: TeX Live (Ubuntu/Debian, Fedora, Arch)
- Não cobrir todas as distribuições Linux no MVP

### ADR-0011: Modelo de conteúdo
- Schema compartilhado via `baseSchema`
- Collections estendem o schema conforme necessário

---

## Troubleshooting

### Build falha com "duplicated mapping key"

**Causa:** Campo duplicado no frontmatter YAML.

**Solução:** Verifique se algum campo (como `tags`) aparece mais de uma vez no frontmatter.

### Build falha com "Required" em campo

**Causa:** Campo obrigatório não preenchido no frontmatter.

**Solução:** Adicione o campo ausente. Campos obrigatórios: `titulo`, `descricao`, `tipo`, `topico`, `mensagemErro` (erros).

### Type check falha

**Causa:** Tipo incompatível ou erro de digitação.

**Solução:** Execute `npx tsc --noEmit` e verifique a linha indicada.

### Página não aparece no build

**Causa:** Arquivo `.md` com frontmatter inválido ou pasta errada.

**Solução:** Verifique se o arquivo está na pasta correta da collection e se o frontmatter segue o schema.

### Busca não encontra conteúdo novo

**Causa:** `search-index.json` não foi regenerado.

**Solução:** Execute `npm run build` novamente. O índice é regenerado a cada build.

### Syntax highlighting não funciona

**Causa:** Bloco de código não está marcado como `latex` ou `tex`.

**Solução:** Use ` ```latex ` ou ` ```tex ` no início do bloco.

---

## Glossário

| Termo | Significado |
|-------|-------------|
| **Collection** | Pasta de conteúdo Markdown gerenciada pelo Astro |
| **Frontmatter** | Metadados YAML no início de um arquivo `.md` |
| **Slug** | Identificador URL (nome do arquivo sem extensão) |
| **Content Layer** | API do Astro para carregar conteúdo (substituiu o antigo `type: 'content'`) |
| **ADR** | Architecture Decision Record (decisão arquitetural documentada) |
| **Shiki** | Biblioteca de syntax highlighting usada pelo Astro |
| **Zod** | Biblioteca de validação de schema usada pelo Astro |
