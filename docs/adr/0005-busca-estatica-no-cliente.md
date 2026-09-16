# Busca estática no cliente

O RF01 exige que o usuário possa pesquisar conteúdos por palavras-chave. A arquitetura do projeto utiliza Astro, um framework estático sem backend em tempo de execução. Isso exclui naturalmente soluções de busca baseadas em servidor ou banco de dados.

Uma busca estática no cliente — com índice gerado durante o build — atende à necessidade do MVP sem acrescentar infraestrutura de backend. A solução é limitada ao conteúdo indexado, mas isso é suficiente para a primeira versão, cujo volume de conteúdos é pequeno e controlado.

**Decisão:** A busca será implementada com índice estático gerado no build, utilizando biblioteca compatível com Astro (ex: Pagefind, Fuse.js). A busca considera títulos, descrições e metadados dos conteúdos. Serviços externos ou soluções com backend ficam para evolução futura, caso a quantidade de conteúdos ou necessidades de buscas mais avançadas justifiquem.

**Alternativas consideradas**
- Backend para busca (ex: API com Elasticsearch): rejeitado — infraestrutura desnecessária para o volume de conteúdos do MVP.
- Google Custom Search: rejeitado — dependência de serviço externo, experiência de uso menos integrada.
- Sem busca no MVP: rejeitado — a busca é um recurso com alta demanda (10/14 participantes) e impacto direto na usabilidade.
