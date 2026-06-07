# Coffee Delivery

Aplicação de e-commerce para pedido de cafés especiais, desenvolvida com React + TypeScript + Styled Components.

![Coffee Delivery Preview](./public/coffees/tradicional.svg)

---

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Core | Vite + React 19 + TypeScript (Strict Mode) |
| Estilização | Styled Components v6 + Design Tokens |
| Roteamento | React Router DOM v7 |
| Estado Global | Context API + useReducer |
| Formulários | React Hook Form + Zod |
| Persistência | LocalStorage |
| Ícones | Lucide React |

---

## Funcionalidades

- **Catálogo de cafés** — 9 variações com tags, descrição e preço
- **Carrinho global** — adicionar, remover, alterar quantidade, persistência no LocalStorage
- **Checkout completo** — formulário de endereço com validação Zod + 3 métodos de pagamento
- **Página de sucesso** — exibe resumo do pedido com endereço e método de pagamento
- **Dark Mode** — alternância Light/Dark com persistência no LocalStorage
- **Responsivo** — grid adaptável de 1 a 4 colunas sem breakpoints manuais

---

## Design System

O projeto utiliza um sistema de tokens de cor centralizado em `src/styles/themes/`:

```
Light Theme  →  src/styles/themes/default.ts
Dark Theme   →  src/styles/themes/dark.ts
```

Tokens disponíveis: `brand-purple`, `brand-yellow` (e variantes `dark`/`light`) + `base-background`, `base-card`, `base-text`, `base-title`, `base-label`, `base-input`, `base-button`, `base-hover`, `base-subtitle`, `white`.

---

## Estrutura do Projeto

```
src/
├── @types/
│   └── styled.d.ts              # Tipagem do DefaultTheme
├── assets/                      # SVGs (logo, delivery)
├── components/
│   ├── Header/                  # Navegação + toggle de tema + badge do carrinho
│   ├── Input/                   # Input reutilizável com validação
│   └── QuantityInput/           # Controle numérico +/-
├── contexts/
│   ├── CartContext.tsx           # Carrinho global + orderData
│   └── ThemeModeContext.tsx      # Light/Dark mode
├── data/
│   └── coffees.ts               # Catálogo mockado (9 cafés)
├── layouts/
│   └── DefaultLayout/           # Header persistente + Outlet
├── pages/
│   ├── Home/                    # Hero Banner + grid de cafés
│   ├── Checkout/                # Formulário + resumo do carrinho
│   └── Success/                 # Confirmação do pedido
├── reducers/
│   └── cart/
│       ├── actions.ts           # Action types + creators
│       └── reducer.ts           # Reducer puro (imutável)
├── routes/
│   └── Router.tsx               # Configuração das rotas
├── styles/
│   ├── global.ts                # Reset CSS + fontes + tema global
│   └── themes/
│       ├── default.ts           # Light theme
│       └── dark.ts              # Dark theme
└── types/
    ├── coffee.ts                # Coffee + CartItem
    └── order.ts                 # OrderData
```

---

## Como rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview
```

---

## Fluxo da Aplicação

```
Home (catálogo)
  │  Adicionar ao carrinho → CartContext (useReducer + localStorage)
  ▼
Checkout
  │  Preencher endereço + método de pagamento (RHF + Zod)
  │  Submit → setOrderData() + cleanCart() + navigate('/success')
  ▼
Success
  │  Exibe endereço e método de pagamento do pedido
  │  F5 sem pedido → redirect para Home (redirect guard)
  ▼
Home
```

---

## Dark Mode

O tema é gerenciado pelo `ThemeModeContext` e persiste no LocalStorage com a chave `@coffee-delivery:theme-1.0.0`. O botão de alternância fica no Header (ícone `Moon` / `Sun`).

A hierarquia de providers garante que o `ThemeProvider` do Styled Components receba o tema correto de forma dinâmica:

```
BrowserRouter
  └── ThemeModeProvider
        └── ThemedApp  ←  seleciona defaultTheme ou darkTheme
              └── ThemeProvider (Styled Components)
                    └── CartContextProvider
```

---

## Regras de Arquitetura

- **Sem `any`** — tipagem estrita em todo o projeto
- **`import type`** obrigatório para imports exclusivos de tipos (`verbatimModuleSyntax: true`)
- **Sem `enum`** — substituídos por `const object + as const` (`erasableSyntaxOnly: true`)
- **Imutabilidade rigorosa** no reducer — spread, map e filter; nunca mutação direta
- **Componentes semânticos** — `article`, `header`, `footer`, `main`, `section`, `ul/li`

---

## 📄 Licença

MIT

Criado por João Breno
