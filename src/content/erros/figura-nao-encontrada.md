---
titulo: "Figura ou tabela não encontrada"
descricao: "O arquivo de imagem ou recurso externo não foi encontrado no caminho especificado."
mensagemErro: "File not found ou File imagem.png not found"
tipo: "erro"
topico: "erros"
tags: ["figuras", "arquivos", "caminho", "compilacao"]
causa: "O caminho especificado para incluir uma imagem ou arquivo externo está incorreto ou o arquivo não existe no local indicado. Pode ser erro de digitação, caminho relativo incorreto ou arquivo não copiado para o diretório correto."
comoCorrigir: "Verifique se o arquivo existe no caminho especificado. Use caminhos relativos ao diretório do documento principal. Se o arquivo estiver em subdiretório, inclua o caminho completo (ex: imagens/foto.png)."
exemploProblematico: "\\includegraphics{figuras/diagrama.png}"
exemploCorrigido: "\\includegraphics{diagrama.png}"
observacoes: "O LaTeX procura arquivos no diretório atual e nos diretórios definidos em TEXINPUTS. Para organizar melhor, crie subdiretórios para tipos diferentes de arquivos (imagens/, tabelas/, etc.) e configure o caminho corretamente."
---

## Por que este erro ocorre

O LaTeX precisa encontrar fisicamente o arquivo para incluí-lo no documento. Se o caminho está incorreto, o compilador não consegue localizar o arquivo.

## Como resolver

1. Verifique se o arquivo existe no caminho especificado
2. Confirme o caminho relativo ao diretório do documento
3. Use \\graphicspath para definir diretórios de busca

## Dicas de prevenção

- Organize os arquivos em subdiretórios claros
- Use caminhos relativos simples
- Verifique extensões de arquivo (.png, .jpg, .pdf)
