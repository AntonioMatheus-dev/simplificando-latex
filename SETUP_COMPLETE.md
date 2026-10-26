# Registro de configuração

Este arquivo anteriormente descrevia o scaffold inicial e continha números, funcionalidades e comandos que já não correspondiam ao repositório. O estado atual deve ser consultado em [README.md](./README.md), [ASTRO_SETUP.md](./ASTRO_SETUP.md) e [CHECKLIST.md](./CHECKLIST.md).

Resumo atual:

- Astro 7.2.1, saída estática e TypeScript estrito.
- Cinco coleções de conteúdo em Markdown, validadas por schemas.
- Rotas estáticas para tópicos, tutoriais, roteiros, exemplos, templates e erros.
- Busca no cliente baseada no índice local gerado durante o build.
- Filtros secundários por tipo de trabalho, dificuldade e etapa na navegação por tópicos.
- Prévia e download dos arquivos de template.
- Sem autenticação, backend, banco de dados ou compilação LaTeX no site.

Validações registradas no checklist: `npm run build` e `npx --no-install tsc --noEmit`. O projeto não possui uma suíte de testes automatizados configurada.
