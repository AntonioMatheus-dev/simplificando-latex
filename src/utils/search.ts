export type SearchItem = {
  titulo: string;
  descricao: string;
  topico: string;
  tags?: string[];
};

export const normalize = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export const filterItems = (items: SearchItem[], query: string) => {
  const term = normalize(query.trim());

  if (!term) return items;

  return items.filter((item) => {
    const haystack = normalize(
      `${item.titulo} ${item.descricao} ${item.topico} ${(item.tags ?? []).join(' ')}`
    );

    return haystack.includes(term);
  });
};