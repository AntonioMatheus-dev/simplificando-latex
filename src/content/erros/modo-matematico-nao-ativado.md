---
titulo: "Modo matemático não ativado"
descricao: "Um símbolo matemático foi usado fora do modo matemático no LaTeX."
mensagemErro: "Missing $ inserted"
tipo: "erro"
topico: "erros"
tags: ["matematica", "simbolos", "sintaxe", "compilacao"]
causa: "Um símbolo matemático (como _, ^, ou outros caracteres especiais) foi usado fora do modo matemático. No LaTeX, símbolos matemáticos só funcionam dentro de $...$ (inline) ou \\[...\\] (display)."
comoCorrigir: "Coloque a expressão matemática entre $ para modo inline ou use \\[...\\] para expressões em;display. Verifique se todos os caracteres especiais estão dentro do modo matemático."
exemploProblematico: "A equação é y = x^2 + 1"
exemploCorrigido: "A equação é $y = x^2 + 1$"
observacoes: "Caracteres que requerem modo matemático: _ (subescrita), ^ (sobrescrita), & (alinhamento em tabelas), # (parâmetros), % (comentário fora do modo verbatim). Se você precisa desses caracteres como texto, use \\_, \\^, etc."
---

## Por que este erro ocorre

O LaTeX interpreta certos caracteres como operadores matemáticos. Quando eles aparecem fora do modo matemático, o compilador tenta inserir automaticamente um $, mas isso geralmente não produz o resultado desejado.

## Como resolver

1. Identifique o caractere que causou o erro
2. Coloque a expressão entre $ ou \\[...\\]
3. Use \\caractere se precisar do caractere como texto

## Dicas de prevenção

- Aprenda quais caracteres requerem modo matemático
- Use o modo matemático sempre que inserir expressões matemáticas
- Verifique se os $ estão balanceados
