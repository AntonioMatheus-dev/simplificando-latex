# Configuração do Astro - Simplificando LaTeX

## 📋 Resumo da Instalação

O projeto foi configurado com sucesso usando Astro 7.2.1 com as seguintes características:

### ✅ Configurações Aplicadas

1. **TypeScript Strict** - Modo rigoroso do TypeScript ativado
2. **MDX Support** - Suporte para componentes Astro dentro de Markdown
3. **Sitemap automático** - Geração de sitemap.xml para SEO
4. **CSS Modular** - Estilos encapsulados por componente
5. **Path Aliases** - Alias `@` para fácil importação

### 📦 Dependências Instaladas

```
astro@^7.2.1 - Framework web estático otimizado
@astrojs/mdx@^7.0.5 - Integração MDX
@astrojs/sitemap@^3.1.1 - Geração de sitemap
typescript@^5.3.3 - TypeScript com tipos
```

## 🏗️ Estrutura Criada

```
src/
├── components/
│   ├── content/
│   │   ├── CodeExample.astro
│   │   ├── TutorialCard.astro
│   │   └── TemplateCard.astro
│   ├── navigation/
│   │   ├── Header.astro
│   │   ├── Sidebar.astro
│   │   └── Breadcrumb.astro
│   └── ui/
│       ├── Button.astro
│       └── Search.astro
├── layouts/
│   ├── BaseLayout.astro
│   └── ContentLayout.astro
├── pages/
│   ├── index.astro (página inicial)
│   ├── tutoriais/
│   ├── roteiros/
│   ├── exemplos/
│   └── templates/
├── content/
│   ├── tutoriais/ (coleção MDX)
│   ├── roteiros/
│   ├── exemplos/
│   └── templates/
├── styles/
│   └── global.css
└── content.config.ts (schemas de conteúdo)

public/
├── favicon.svg
├── images/
├── templates/
└── downloads/
```

## 🚀 Scripts Disponíveis

```bash
npm run dev       # Inicia servidor de desenvolvimento (localhost:3000)
npm run build     # Compila para produção (pasta dist/)
npm run preview   # Visualiza build localmente
npm run astro     # Acesso direto ao CLI do Astro
```

## 📚 Seções do Site Implementadas

### 1. **Página Inicial** (`/`)
- Título principal
- Links para as 4 seções
- Estilos responsivos

### 2. **Tutoriais** (`/tutoriais`)
- Grid de tutoriais com cards
- Níveis de dificuldade (Iniciante, Intermediário, Avançado)
- Componente reutilizável `TutorialCard`

### 3. **Roteiros** (`/roteiros`)
- Lista de guias detalhados
- Links para roteiros específicos
- Exemplo: Artigos científicos, Teses, Beamer, Referências

### 4. **Exemplos** (`/exemplos`)
- Snippets de código LaTeX
- Realce de sintaxe
- Categorias: Exemplos Básicos, Matemática, etc.
- Componente `CodeExample` reutilizável

### 5. **Templates** (`/templates`)
- Grid de templates para download
- Categorização por tipo
- Componente `TemplateCard` reutilizável

## 🎨 Design e Componentes

### Componentes de Conteúdo
- **CodeExample** - Exibe código com tema escuro e realce
- **TutorialCard** - Card com nível de dificuldade e cores indicativas
- **TemplateCard** - Card com informações de download

### Componentes de Navegação
- **Header** - Cabeçalho sticky com logo e navegação
- **Sidebar** - Barra lateral com links de seção
- **Breadcrumb** - Navegação hierárquica

### Componentes UI
- **Button** - Botão com variantes (primary, secondary, outline) e tamanhos
- **Search** - Campo de busca com ícone SVG

## 📖 Usando MDX para Conteúdo

Para adicionar novo conteúdo em MDX:

```bash
# Criar arquivo em src/content/[colecao]/seu-arquivo.mdx
---
title: "Título"
description: "Descrição breve"
author: "Seu Nome"
pubDate: 2024-01-01
difficulty: "Intermediário"  # Apenas para tutoriais
tags: ["tag1", "tag2"]
---

# Conteúdo

Seu conteúdo em Markdown aqui.

<CodeExample 
  title="Exemplo de Código"
  language="latex"
  code={`\\documentclass{article}\n\\begin{document}\nHello\n\\end{document}`}
/>
```

## 🔧 Configurações Técnicas

### astro.config.mjs
- Output estático (`output: 'static'`)
- Integração com MDX para componentes em Markdown
- Alias de caminho (`@` → `/src`)
- Site URL configurável para sitemap

### tsconfig.json
- Modo strict ativado
- Herança de `astro/tsconfigs/strict`
- Suporte JSX com React

### content.config.ts
Define schemas Zod para validação de conteúdo:
- **tutoriais** - Com suporte a dificuldade
- **roteiros** - Guias com autor e data
- **exemplos** - Snippets com linguagem
- **templates** - Downloads com categoria

## 🎨 Estilos Globais

- **Paleta de cores**: Azul principal (#3b82f6), Cinzas neutros, Verde/Amarelo/Vermelho para dificuldades
- **Tipografia**: Sistema sans-serif do sistema operacional
- **Espaçamento**: Sistema de REM baseado em 1rem = 16px
- **Responsivo**: Mobile-first com breakpoints em 640px e 768px

## ✨ Recursos Implementados

✅ Geração de sitemap automática
✅ Responsividade mobile
✅ CSS modular e encapsulado
✅ Componentes reutilizáveis
✅ Suporte a MDX
✅ TypeScript Strict
✅ Favicon SVG
✅ Estrutura de coleções de conteúdo
✅ Path aliases para imports limpos
✅ Build otimizado para produção

## 🚀 Próximos Passos

1. Adicionar conteúdo MDX nas coleções
2. Implementar funcionalidade de busca
3. Adicionar temas de cores personalizáveis
4. Implementar comentários ou feedback
5. Adicionar analytics
6. Deploy em plataforma de hosting

## 📞 Desenvolvimento Local

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Abrir em: http://localhost:3000

# Em outro terminal, ver logs em tempo real
# O servidor recarrega automaticamente ao salvar arquivos
```

## 🐛 Troubleshooting

Se encontrar erros:

1. Verifique se Node.js 18+ está instalado: `node --version`
2. Limpe cache: `rm -rf node_modules && npm install`
3. Verifique erros de compilação: `npm run build`
4. Consulte logs de desenvolvimento: `npm run dev`

## 📚 Recursos Oficiais

- [Documentação Astro](https://docs.astro.build)
- [Integração MDX](https://docs.astro.build/en/guides/integrations-guide/mdx/)
- [TypeScript em Astro](https://docs.astro.build/en/guides/typescript/)
- [Componentes Astro](https://docs.astro.build/en/basics/astro-components/)
