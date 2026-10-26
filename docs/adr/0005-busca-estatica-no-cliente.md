# Busca estática no cliente

O RF-001 exige que o usuário possa pesquisar conteúdos por palavras-chave. A arquitetura do projeto utiliza Astro, um framework estático sem backend em tempo de execução. Isso exclui naturalmente soluções de busca baseadas em servidor ou banco de dados.

Uma busca estática no cliente — com índice gerado durante o build — atende à necessidade do MVP sem acrescentar infraestrutura de backend. A solução é limitada ao conteúdo indexado, mas isso é suficiente para a primeira versão, cujo volume de conteúdos é pequeno e controlado.

**Decisão:** A busca usa um índice JSON estático gerado no build e JavaScript vanilla no navegador, sem biblioteca externa. O índice considera título, descrição e metadados dos conteúdos (tipo, tópico, tipo de trabalho, dificuldade, etapa e tags), incluindo as collections de erros. A integração percorre recursivamente os arquivos Markdown das collections. A decisão foi tomada para manter a busca local e compatível com a arquitetura estática; se o volume ou os requisitos mudarem significativamente, a estratégia poderá ser reavaliada. Serviços externos ou soluções com backend ficam para evolução futura.

**Alternativas consideradas**
- Backend para busca (ex: API com Elasticsearch): rejeitado — infraestrutura desnecessária para o volume de conteúdos do MVP.
- Google Custom Search: rejeitado — dependência de serviço externo, experiência de uso menos integrada.
- Sem busca no MVP: rejeitado — a busca é um recurso com alta demanda (10/14 participantes) e impacto direto na usabilidade.
