---
titulo: "Pacote não incluído"
descricao: "Um pacote necessário não foi carregado no preâmbulo do documento."
mensagemErro: "Undefined control sequence ou Package ... not found"
tipo: "erro"
topico: "erros"
tags: ["pacotes", "usepackage", "compilacao"]
causa: "O documento usa um comando que depende de um pacote que não foi incluído com \\usepackage no preâmbulo. Por exemplo, usar \\includegraphics sem incluir o pacote graphicx."
comoCorrigir: "Identifique qual pacote fornece o comando que está causando o erro. Adicione \\usepackage{nome-do-pacote} no preâmbulo, antes de \\begin{document}."
exemploProblematico: "\\begin{document}\n\\includegraphics{imagem.png}\n\\end{document}"
exemploCorrigido: "\\usepackage{graphicx}\n\\begin{document}\n\\includegraphics{imagem.png}\n\\end{document}"
observacoes: "Pacotes comuns: graphicx (imagens), amsmath (matemática), geometry (margens), hyperref (links). Consulte a documentação para saber qual pacote contém o comando que você precisa."
---

## Por que este erro ocorre

O LaTeX divide funcionalidades em pacotes. Quando você usa um comando de um pacote não carregado, o compilador não o reconhece.

## Como resolver

1. Identifique o comando que causou o erro
2. Descubra qual pacote o fornece
3. Adicione \\usepackage no preâmbulo

## Dicas de prevenção

- Consulte a documentação antes de usar comandos novos
- Mantenha uma lista de pacotes常用的 no preâmbulo
- Compile frequentemente para identificar erros cedo
