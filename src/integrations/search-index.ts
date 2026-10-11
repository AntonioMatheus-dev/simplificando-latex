import type { AstroIntegration } from 'astro';
import { writeFileSync, mkdirSync, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

interface SearchItem {
  titulo: string;
  descricao: string;
  tipo: string;
  topico: string;
  tags: string[];
  url: string;
}

function getCollectionPath(tipo: string): string {
  const paths: Record<string, string> = {
    tutorial: 'tutoriais',
    roteiro: 'roteiros',
    exemplo: 'exemplos',
    template: 'templates',
  };
  return paths[tipo] || tipo;
}

function parseFrontmatter(content: string): Record<string, string> {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};

  const frontmatter: Record<string, string> = {};
  const lines = match[1].split('\n');

  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();
      value = value.replace(/^["']|["']$/g, '');
      frontmatter[key] = value;
    }
  }

  return frontmatter;
}

function generateSearchIndexFromFiles(contentDir: string): SearchItem[] {
  const collections = ['tutoriais', 'roteiros', 'exemplos', 'templates'];
  const items: SearchItem[] = [];

  for (const collection of collections) {
    const collectionPath = resolve(contentDir, collection);
    if (!existsSync(collectionPath)) continue;

    const files = readdirSync(collectionPath);

    for (const file of files) {
      if (!file.endsWith('.md')) continue;

      const filePath = resolve(collectionPath, file);
      if (!statSync(filePath).isFile()) continue;

      const content = readFileSync(filePath, 'utf-8');
      const frontmatter = parseFrontmatter(content);

      const titulo = frontmatter['titulo'] || '';
      const descricao = frontmatter['descricao'] || '';
      const tipo = frontmatter['tipo'] || collection.replace(/s$/, '');
      const topico = frontmatter['topico'] || '';
      const tagsStr = frontmatter['tags'] || '';
      const tags = tagsStr ? tagsStr.replace(/[\[\]"]/g, '').split(',').map(t => t.trim()) : [];

      const id = file.replace('.md', '');
      items.push({
        titulo,
        descricao,
        tipo,
        topico,
        tags,
        url: `/${getCollectionPath(tipo)}/${id}`,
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
