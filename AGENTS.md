# Typing Speed Test

Aplicação web de **teste de velocidade de digitação** (desafio do **Frontend Mentor**) construída com **Angular** (change detection **zoneless**).

## Stack

- **Framework:** Angular (TypeScript, modo *zoneless*)
- **Documentação de componentes:** Storybook (com acessibilidade e docs)
- **Testes:** Vitest (`npm test`)
- **Formatação:** Prettier

## Design e Acessibilidade

- Siga o guia de estilo em `design/style-guide.md` e as telas de referência em `design/design-screens/`.
- O layout deve ser responsivo a partir de `320px`, atendendo requisitos WCAG.

## Convenções do Repositório

- Arquitetura orientada a **features** em `src/app/features/` e código reutilizável em `src/app/shared/`.
- Cada componente de feature deve ter arquivos separados (`.ts`, `.html`, `.css`) e uma story dedicada (`.stories.ts`) no Storybook.
- Commits devem seguir o padrão **Conventional Commits** (ex.: `feat(escopo): ...`, `fix(escopo): ...`).
