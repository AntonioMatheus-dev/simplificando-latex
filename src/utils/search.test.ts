import { describe, expect, it } from 'vitest';
import { filterItems, normalize } from './search';

describe('search utils', () => {
  it('normaliza acentos', () => {
    expect(normalize('Instalação')).toBe('instalacao');
  });

  it('filtra itens pela busca', () => {
    const items = [
      {
        titulo: 'Instalação do LaTeX',
        descricao: 'Como instalar o ambiente',
        topico: 'instalacao-configuracao',
        tags: ['latex', 'instalacao'],
      },
      {
        titulo: 'Estrutura do documento',
        descricao: 'Seções e capítulos',
        topico: 'estrutura',
        tags: ['documento'],
      },
    ];

    expect(filterItems(items, 'instala')).toHaveLength(1);
    expect(filterItems(items, 'estrutura')).toHaveLength(1);
    expect(filterItems(items, 'latex')).toHaveLength(1);
  });
});