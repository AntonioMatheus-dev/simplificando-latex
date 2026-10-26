# ADR-0010 — Instalação recomendada por sistema operacional no MVP

## Status

Aceito

## Contexto

Usuários iniciantes precisam de orientação para instalar um ambiente LaTeX antes de utilizar os conteúdos da plataforma.

A primeira versão do projeto apresentava um guia focado exclusivamente no Windows e na distribuição MiKTeX. Entretanto, parte do público pode utilizar sistemas Linux, tornando útil oferecer também um caminho de instalação para esse ambiente.

Ao mesmo tempo, não é objetivo do MVP documentar todas as distribuições Linux ou todas as possibilidades de configuração existentes.

## Decisão

O guia de instalação do MVP oferecerá orientações para:

- **Windows**, utilizando o MiKTeX;
- **Linux**, utilizando a TeX Live.

No Linux, o guia apresentará exemplos para algumas distribuições amplamente utilizadas, como Ubuntu/Debian, Fedora e Arch Linux.

O conteúdo não terá como objetivo cobrir todas as distribuições Linux, métodos alternativos de instalação ou todas as configurações possíveis.

O guia também incluirá uma verificação da instalação utilizando o comando `pdflatex` e um documento LaTeX simples de teste.

## Consequências

### Positivas

- O guia atende usuários de Windows e Linux.
- Mantém uma orientação simples para iniciantes.
- Evita apresentar uma quantidade excessiva de alternativas.
- Permite verificar a instalação antes de avançar para os demais conteúdos da plataforma.

### Negativas

- Usuários de distribuições Linux não contempladas diretamente poderão precisar consultar documentação adicional.
- O guia precisa ser atualizado caso os procedimentos de instalação das distribuições apresentadas mudem significativamente.
- A inclusão do Linux aumenta um pouco a quantidade de conteúdo de manutenção do guia.

## Fora do escopo

Este ADR não inclui:

- Cobertura de todas as distribuições Linux;
- Instalação de todos os editores LaTeX existentes;
- Configuração avançada do ambiente;
- Compilação de LaTeX dentro da própria plataforma;
- Execução de código LaTeX no servidor;
- Criação de um instalador próprio.