import { getCollection } from 'astro:content';

export const prerender = true;

export async function GET() {
  const collections = await Promise.all([
    getCollection('tutoriais'),
    getCollection('roteiros'),
    getCollection('exemplos'),
    getCollection('templates'),
    getCollection('erros'),
  ]);

  const items = collections
    .flatMap((collection) =>
      collection.map((entry) => ({
        titulo: entry.data.titulo,
        descricao: entry.data.descricao,
        tipo: entry.data.tipo,
        topico: entry.data.topico,
        tipoTrabalho: entry.data.tipoTrabalho,
        dificuldade: entry.data.dificuldade,
        etapa: entry.data.etapa,
        tags: entry.data.tags ?? [],
        url: `/${entry.collection}/${entry.id}`,
      })),
    )
    .sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));

  return new Response(JSON.stringify(items, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
