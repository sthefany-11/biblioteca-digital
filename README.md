
# Biblioteca Aurora

## Sobre o projeto

A Biblioteca Aurora é uma biblioteca digital desenvolvida para a disciplina de Programação de Tecnologias para Aplicações Cliente II.

O sistema permite consultar livros, filtrar por gênero, realizar empréstimos, devoluções e reservas por e-mail.

## Tecnologias utilizadas

- React 18
- JavaScript
- Vite
- Tailwind CSS v4
- shadcn/ui

## Como executar o projeto

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Funcionalidades

- Catálogo com 10 livros e 5 gêneros.
- Layout responsivo.
- Filtro por gênero.
- Empréstimos e devoluções.
- Validação de e-mail para reservas.
- Alternância entre tema claro e escuro.
- Consulta assíncrona de disponibilidade.
- Painel com as cinco atividades mais recentes.

## Decisões técnicas

O projeto foi dividido em componentes reutilizáveis para facilitar a organização e a manutenção do código.

O useState foi utilizado para controlar os estados da aplicação. O useEffect foi utilizado para realizar a inscrição e a remoção dos observadores do painel de atividades.

Os empréstimos são atualizados de maneira imutável, evitando alterações diretas no estado.

O Tailwind CSS foi utilizado para a estilização e responsividade, enquanto o shadcn/ui fornece componentes de interface.

## Event Loop

A ordem de execução é:

1. sincrono
2. microtask
3. macrotask

Primeiramente, o código síncrono é executado na Call Stack. Depois, as microtasks, como callbacks de Promises, são executadas. Por último, são executadas as macrotasks, como os callbacks do setTimeout.

## Padrão Observer

O Event Bus utiliza o padrão Observer para permitir a comunicação entre os componentes sem depender da passagem direta de propriedades.

```mermaid
flowchart TD
    A[Componentes] --> B[emit]
    B --> C[Event Bus]
    C --> D[ActivityPanel]
    D --> E[Atualização das atividades]
    D -->|subscribe| C
```

O ActivityPanel realiza a inscrição com subscribe e remove a inscrição quando o componente é desmontado.

## Capturas de tela

### Desktop

![Desktop](screenshots/desktop.png)

### Mobile

![Mobile](screenshots/mobile.png)

### Tema escuro

![Tema escuro](screenshots/dark.png)

## Instituição

Instituto Federal de Mato Grosso do Sul — Campus Nova Andradina.


## Histórico de commits

- 52193ac — Criação do repositório.
- ea7003b — Configuração inicial do projeto.
- 87d446d — Implementação do catálogo de livros.
- 2e1e92f — Layout responsivo e filtros.
- 7a209a5 — Empréstimos e reservas.
- cd4e427 — Event Bus e painel de atividades.
- 70d1ff5 — Integração dos componentes e estados.

