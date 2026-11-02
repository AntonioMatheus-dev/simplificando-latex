import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';

describe('search UI', () => {
  it('renderiza o input de busca', () => {
    const dom = new JSDOM(`
      <search class="site-search">
        <input id="content-search" type="search" />
        <div id="content-search-results" aria-live="polite"></div>
      </search>
    `);

    const input = dom.window.document.querySelector('#content-search');
    expect(input).not.toBeNull();
    expect(input?.getAttribute('type')).toBe('search');
  });
});
