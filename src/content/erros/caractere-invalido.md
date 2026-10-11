---
titulo: "Erro de caractere inválido (encoding)"
descricao: "Caracteres especiais não estão sendo interpretados corretamente pelo compilador LaTeX."
mensagemErro: "Package inputenc Error: Invalid UTF-8 byte sequence"
tipo: "erro"
topico: "erros"
tags: ["encoding", "utf-8", "caracteres-especiais", "compilacao"]
causa: "O arquivo contém caracteres especiais (acentos, cedilha, etc.) que não estão sendo interpretados corretamente pelo compilador LaTeX. Geralmente ocorre quando o arquivo não está salvo em UTF-8 ou quando o pacote inputenc não está configurado."
comoCorrigir: "Verifique se o arquivo está salvo com codificação UTF-8. Adicione \\usepackage[utf8]{inputenc} no preâmbulo do documento. Se o problema persistir, verifique se o editor está realmente salvando em UTF-8."
exemploProblematico: "\\documentclass{article}\n\\begin{document}\nTexto com acentos: café, über, naïve\n\\end{document}"
exemploCorrigido: "\\documentclass{article}\n\\usepackage[utf8]{inputenc}\n\\begin{document}\nTexto com acentos: café, über, naïve\n\\end{document}"
observacoes: "Em LaTeX moderna (pdfLaTeX 2018+), o inputenc com UTF-8 é frequentemente o padrão. Se você estiver usando XeLaTeX ou LuaLaTeX, não precisa deste pacote."
---

## Por que este erro ocorre

O LaTeX não consegue interpretar caracteres que não pertencem ao conjunto ASCII padrão quando o pacote de entrada não está configurado corretamente.

## Como resolver

1. Verifique a codificação do arquivo no editor
2. Adicione o pacote inputenc com UTF-8
3. Recompile o documento

## Dicas de prevenção

- Configure seu editor para salvar sempre em UTF-8
- Prefira XeLaTeX ou LuaLaTeX para documentos com muitos caracteres especiais
