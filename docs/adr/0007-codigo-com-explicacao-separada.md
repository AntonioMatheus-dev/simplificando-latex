# Código com seção de explicação separada

RF-005 (exemplos de código comentados) e RF-006 (explicação de comandos) são requisitos complementares. A decisão sobre como eles se combinam afeta a legibilidade do conteúdo e a experiência de aprendizado.

Incorporar explicações diretamente no código (comentários inline) pode tornar o código difícil de ler e copiar. Manter código e explicação completamente separados pode dificultar a associação entre eles. A abordagem escolhida equilibra essas necessidades: bloco de código com syntax highlighting, seguido de seção de explicação que descreve os comandos utilizados.

**Decisão:** Exemplos de código são apresentados em blocos próprios com destaque de sintaxe, seguidos de seção de explicação separada que descreve os comandos efetivamente utilizados. Comentários inline são permitidos quando contribuem para a compreensão, mas a explicação principal fica na seção separada. Exemplos interativos com expansão/colapso ficam para evolução futura.

**Alternativas consideradas**
- Exemplos inline com comentários: rejeitado — código com muitos comentários fica difícil de ler e copiar.
- Exemplos interativos com toggle: rejeitado — complexidade de implementação sem necessidade no MVP.
