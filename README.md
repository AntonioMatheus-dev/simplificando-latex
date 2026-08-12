# Simplificando o LaTeX

Plataforma web educacional voltada ao apoio de estudantes no processo de aprendizagem do LaTeX e na elaboração de trabalhos acadêmicos.

## 🎯 Objetivo

Desenvolver uma plataforma que centralize tutoriais, roteiros práticos, exemplos e templates relacionados ao uso do LaTeX.

## 👥 Público-alvo

Estudantes de graduação, com foco inicial nos estudantes do IFPI Campus Picos.

## 🚀 Tecnologias

- **Astro 7.2** - Framework web estático otimizado
- **TypeScript Strict** - Tipagem segura
- **MDX** - Markdown com componentes Astro
- **Tailwind CSS** - Utilidades de estilo
- **CSS Modular** - Estilos encapsulados

## 📁 Estrutura do Projeto

```
simplificando-latex/
├── docs/                    # Documentação do projeto
│   ├── pesquisa/           # Pesquisas e questionários
│   ├── requisitos/         # Requisitos e especificações
│   ├── dominio/            # Glossário
│   ├── arquitetura/        # Decisões arquiteturais
│   └── specs/              # Especificações
│
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── content/        # Componentes de conteúdo
│   │   ├── navigation/     # Navegação
│   │   └── ui/             # Componentes UI
│   │
│   ├── content/            # Coleções MDX
│   ├── layouts/            # Layouts
│   ├── pages/              # Páginas (roteamento)
│   └── styles/             # Estilos globais
│
├── public/                 # Arquivos estáticos
├── tests/                  # Testes automatizados
├── astro.config.mjs        # Config do Astro
└── tsconfig.json           # Config TypeScript
```

## 🛠️ Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Setup

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📝 Scripts

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build de produção
- `npm run preview` - Visualizar build localmente
- `npm run astro` - CLI do Astro

## 📋 Situação do projeto

Projeto em fase de **implementação técnica** com estrutura completa de Astro configurada.

## 🔄 Fluxo da pesquisa

1. ✅ Levantamento bibliográfico
2. ✅ Questionário inicial com estudantes
3. ✅ Levantamento e priorização de requisitos
4. 🔄 **Desenvolvimento da plataforma** (em andamento)
5. ⏳ Testes de uso
6. ⏳ Aplicação do System Usability Scale (SUS)
7. ⏳ Análise dos resultados

## 🎨 Componentes Disponíveis

### Conteúdo
- `<CodeExample>` - Exemplos de código
- `<TutorialCard>` - Cards de tutoriais
- `<TemplateCard>` - Cards de templates

### Navegação
- `<Header>` - Cabeçalho
- `<Sidebar>` - Navegação lateral
- `<Breadcrumb>` - Breadcrumb

### UI
- `<Button>` - Botão reutilizável
- `<Search>` - Campo de busca

## 📚 Seções do Site

1. **Tutoriais** - Guias passo a passo para aprender LaTeX
2. **Roteiros** - Guias detalhados para tarefas específicas
3. **Exemplos** - Snippets de código LaTeX
4. **Templates** - Templates prontos para download

## 📖 Criando Conteúdo

Adicione arquivos MDX em `src/content/[colecao]/`:

```mdx
---
title: "Título"
description: "Descrição"
author: "Seu Nome"
pubDate: 2024-01-01
---

# Conteúdo

<CodeExample 
  title="Exemplo" 
  language="latex" 
  code="\\documentclass{article}" 
/>
```

## 🚀 Deploy

Compatível com qualquer plataforma de hosting estático:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

## 📄 Documentação

Veja a [pasta docs/](./docs/) para mais detalhes sobre:
- [Requisitos Funcionais](./docs/requisitos/requisitos-funcionais.md)
- [Requisitos Não-Funcionais](./docs/requisitos/requisitos-nao-funcionais.md)
- [Glossário do Domínio](./docs/dominio/glossario.md)
- [Arquitetura](./docs/arquitetura/visao-geral.md)