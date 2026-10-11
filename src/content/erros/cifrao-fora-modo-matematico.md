---
titulo: "Cifrão sem modo matemático"
descricao: "O caractere $ foi usado fora do contexto de modo matemático."
mensagemErro: "Missing $ inserted"
tipo: "erro"
topico: "erros"
tags: ["matematica", "cifrao", "sintaxe", "compilacao"]
causa: "O caractere $ é reservado para delimitar expressões matemáticas. Quando aparece fora do modo matemático, o compilador tenta inserir automaticamente um $, mas isso geralmente não produz o resultado desejado."
comoCorrigir: "Se você quer escrever o símbolo de cifrão como texto, use \\$. Se quer uma expressão matemática, coloque-a entre $...$."
exemploProblematico: "O preço é $10,00"
exemploCorrigido: "O preço é R\\$10,00"
observacoes: "Outros caracteres que requerem modo matemático: _ (subescrita), ^ (sobrescrita). Para usá-los como texto, preceda-os com \\."
---

## Por que este erro ocorre

O $ é o delimitador do modo matemático no LaTeX. Fora desse modo, ele é interpretado como um erro de sintaxe.

## Como resolver

1. Determine se quer o símbolo $ como texto ou expressão matemática
2. Para texto: use \\$
3. Para matemática: coloque entre $...$

## Dicas de prevenção

- Use \\$ sempre que precisar do símbolo de cifrão no texto
- Lembre-se que $ é reservado para matemática
