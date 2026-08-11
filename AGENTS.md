# Instruções para Agentes

## Regra principal

Não criar funcionalidades que não estejam vinculadas a um requisito documentado, salvo quando explicitamente solicitado.

## Antes de implementar

1. Ler `CONTEXT.md`.
2. Identificar o requisito relacionado.
3. Ler a especificação correspondente.
4. Verificar os critérios de aceitação.
5. Verificar se há decisão arquitetural relacionada.

## Desenvolvimento

- Priorizar código simples e legível.
- Não introduzir dependências sem justificativa.
- Manter separação entre conteúdo educacional, interface e lógica da aplicação.
- Criar testes quando houver comportamento verificável.
- Não alterar requisitos durante a implementação.

## Requisitos

Todos os requisitos devem possuir identificadores:

- RF-001, RF-002... para requisitos funcionais.
- RNF-001, RNF-002... para requisitos não funcionais.

## Rastreabilidade

Uma funcionalidade deve poder ser relacionada a:

Evidência → Necessidade → Requisito → Ticket → Implementação → Teste.

## Uso dos agentes

OpenCode:
- especificação;
- tickets;
- implementação;
- testes;
- correções.

Claude:
- revisão de requisitos;
- revisão arquitetural;
- code review;
- identificação de inconsistências.

O agente revisor não deve alterar automaticamente o código sem solicitação.