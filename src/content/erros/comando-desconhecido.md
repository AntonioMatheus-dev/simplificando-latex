---
titulo: "Comando desconhecido"
descricao: "Um comando LaTeX não está definido ou não está disponível no contexto atual."
mensagemErro: "Undefined control sequence"
tipo: "erro"
topico: "erros"
tags: ["comandos", "sintaxe", "compilacao"]
causa: "O compilador encontrou um comando (\\comando) que não está definido. Pode ser um erro de digitação, um comando que requer um pacote específico não incluído, ou um comando inválido."
comoCorrigir: "Verifique a ortografia do comando. Se for um comando válido, verifique se o pacote que o define está incluído no preâmbulo com \\usepackage. Consulte a documentação do pacote para confirmar a sintaxe correta."
exemploProblematico: "\\usepackage{graphicx}\n\\begin{document}\n\\includegraphics{imagem.png}\n\\end{document}"
exemploCorrigido: "\\usepackage{graphicx}\n\\begin{document}\n\\includegraphics{imagem.png}\n\\end{document}"
observacoes: "Comandos com argumentos opcionais usam colchetes [], não chaves {}. Verifique também se o comando está sendo usado dentro do contexto correto (alguns comandos só funcionam dentro de certos ambientes)."
---

## Por que este erro ocorre

O LaTeX interpreta qualquer sequência iniciada com \\ como um comando. Se o comando não existe ou não está disponível, ocorre este erro.

## Como resolver

1. Verifique a ortografia do comando
2. Inclua o pacote necessário no preâmbulo
3. Confirme se o comando é válido no contexto atual

## Dicas de prevenção

- Consulte a documentação antes de usar comandos novos
- Useocomplete do editor para evitar erros de digitação
- Mantenha uma lista de pacotes常用的 no preâmbulo
