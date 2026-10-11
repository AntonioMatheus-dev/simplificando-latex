import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const topicos = [
  'estrutura',
  'formatacao',
  'imagens',
  'tabelas',
  'equacoes',
  'citacoes',
  'referencias',
  'normas-abnt',
  'erros',
  'instalacao-configuracao',
] as const;

const tiposConteudo = ['tutorial', 'roteiro', 'exemplo', 'template', 'erro'] as const;

const tiposTrabalho = [
  'tcc',
  'artigo',
  'trabalho-disciplina',
  'relatorio',
  'apresentacao',
  'geral',
] as const;

const niveisDificuldade = ['basico', 'intermediario', 'avancado'] as const;

const etapas = [
  'iniciacao',
  'estruturacao',
  'formatacao',
  'elementos',
  'citacoes-referencias',
  'revisao',
  'finalizacao',
] as const;

const baseSchema = z.object({
  titulo: z.string(),
  descricao: z.string(),
  tipo: z.enum(tiposConteudo),
  topico: z.enum(topicos),
  tipoTrabalho: z.enum(tiposTrabalho).optional(),
  dificuldade: z.enum(niveisDificuldade).optional(),
  etapa: z.enum(etapas).optional(),
  preRequisitos: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
});

const tutoriaisCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tutoriais' }),
  schema: baseSchema,
});

const roteirosCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/roteiros' }),
  schema: baseSchema,
});

const exemplosCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/exemplos' }),
  schema: baseSchema,
});

const templatesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/templates' }),
  schema: baseSchema.extend({
    arquivo: z.string().optional(),
  }),
});

const errosCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/erros' }),
  schema: baseSchema.extend({
    mensagemErro: z.string(),
    causa: z.string(),
    comoCorrigir: z.string(),
    exemploProblematico: z.string().optional(),
    exemploCorrigido: z.string().optional(),
    observacoes: z.string().optional(),
  }),
});

export const collections = {
  tutoriais: tutoriaisCollection,
  roteiros: roteirosCollection,
  exemplos: exemplosCollection,
  templates: templatesCollection,
  erros: errosCollection,
};
