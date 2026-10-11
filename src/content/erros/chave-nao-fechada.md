---
titulo: "Chave não fechada"
descricao: "Uma chave de abertura { não foi fechada com } correspondente no documento LaTeX."
mensagemErro: "Runaway argument? ... ended by \\end{document}"
tipo: "erro"
topico: "erros"
tags: ["sintaxe", "chaves", "compilacao"]
causa: "Uma chave de abertura { não foi fechada com } correspondente. O compilador encontra o fim do documento antes de encontrar o fechamento da chave."
comoCorrigir: "Use um editor comHighlighting de parênteses/chaves para identificar onde a chave foi aberta e não fechada. Verifique se todas as chaves de abertura possuem um fechamento correspondente."
exemploProblematico: "\\textbf{Texto em negrito sem fechar a chave\nMais texto aqui.}"
exemploCorrigido: "\\textbf{Texto em negrito} sem fechar a chave\nMais texto aqui."
observacoes: "Erros de chaves são difíceis de localizar manualmente em documentos grandes. Use ferramentas de verificação do editor ou compile frequentemente para identificar cedo."
---

## Por que este erro ocorre

O LaTeX usa chaves delimitar argumentos de comandos e ambientes. Quando uma chave não é fechada, o compilador interpreta todo o restante do documento como parte daquele argumento.

## Como resolver

1. Identifique onde a chave foi aberta
2. Adicione a chave de fechamento no local correto
3. Recompile

## Dicas de prevenção

- Compile com frequência para identificar erros cedo
- Use editores com verificação de parênteses/chaves
- Prefira ambientes do que comandos inline para trechos longos
