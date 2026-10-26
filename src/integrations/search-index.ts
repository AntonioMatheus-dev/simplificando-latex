import type { AstroIntegration } from 'astro';
import { writeFileSync, mkdirSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

interface SearchItem {
  titulo: string;
  descricao: string;
  tipo: string;
  topico: string;
  tipoTrabalho?: string;
  dificuldade?: string;
  etapa?: string;
  tags: string[];
  url: string;
}

interface Frontmatter {
  [key: string]: string | string[];
}

function getCollectionPath(tipo: string): string {
  const paths: Record<string, string> = {
    tutorial: 'tutoriais',
    roteiro: 'roteiros',
    exemplo: 'exemplos',
    template: 'templates',
    erro: 'erros',
  };
  return paths[tipo] || tipo;
}

function parseFrontmatter(content: string): Frontmatter {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};

  const lines = match[1].split('\n');
  const frontmatter: Frontmatter = {};
  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      const value = line.slice(colonIndex + 1).trim();
      if (value) frontmatter[key] = value.replace(/^["']|["']$/g, '');
    }
  }

  const tagsIndex = lines.findIndex((line) => /^tags:\s*/.test(line));
  if (tagsIndex >= 0) {
    const tagsDeclaration = lines[tagsIndex].replace(/^tags:\s*/, '').trim();
    if (tagsDeclaration.startsWith('[') && tagsDeclaration.endsWith(']')) {
      frontmatter.tags = tagsDeclaration
        .slice(1, -1)
        .split(',')
        .map((tag) => tag.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      const tags: string[] = [];
      for (const line of lines.slice(tagsIndex + 1)) {
        const tagMatch = line.match(/^\s+-\s+(.+)\s*$/);
        if (!tagMatch) {
          if (line.trim()) break;
          continue;
        }
        tags.push(tagMatch[1].trim().replace(/^["']|["']$/g, ''));
      }
      frontmatter.tags = tags;
    }
  }

  return frontmatter;
}

function getStringField(frontmatter: Frontmatter, field: string): string | undefined {
  const value = frontmatter[field];
  return typeof value === 'string' ? value : undefined;
}

function listMarkdownFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return listMarkdownFiles(path);
    return entry.isFile() && entry.name.endsWith('.md') ? [path] : [];
  });
}

function generateSearchIndexFromFiles(contentDir: string): SearchItem[] {
  const collections = ['tutoriais', 'roteiros', 'exemplos', 'templates', 'erros'];
  const items: SearchItem[] = [];

  for (const collection of collections) {
    const collectionPath = resolve(contentDir, collection);
    if (!existsSync(collectionPath)) continue;

    for (const filePath of listMarkdownFiles(collectionPath)) {
      const file = filePath.slice(collectionPath.length + 1);
      const content = readFileSync(filePath, 'utf-8');
      const frontmatter = parseFrontmatter(content);
      const tipo = getStringField(frontmatter, 'tipo') ?? collection.replace(/s$/, '');
      const id = file.replace(/\.md$/, '');
      const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [];
      items.push({
        titulo: getStringField(frontmatter, 'titulo') ?? '',
        descricao: getStringField(frontmatter, 'descricao') ?? '',
        tipo,
        topico: getStringField(frontmatter, 'topico') ?? '',
        tipoTrabalho: getStringField(frontmatter, 'tipoTrabalho'),
        dificuldade: getStringField(frontmatter, 'dificuldade'),
        etapa: getStringField(frontmatter, 'etapa'),
        tags,
        url: `/${getCollectionPath(tipo)}/${id.replace(/\\/g, '/')}`,
      });
    }
  }

  return items;
}

export function searchIndexPlugin(): AstroIntegration {
  return {
    name: 'search-index',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const __dirname = dirname(fileURLToPath(import.meta.url));
        const contentDir = resolve(__dirname, '../../src/content');

        const searchIndex = generateSearchIndexFromFiles(contentDir);

        const outputDir = resolve(dir.pathname || dir.toString());
        if (!existsSync(outputDir)) {
          mkdirSync(outputDir, { recursive: true });
        }

        const outputPath = resolve(outputDir, 'search-index.json');
        writeFileSync(outputPath, JSON.stringify(searchIndex, null, 2));
      },
    },
  };
}
