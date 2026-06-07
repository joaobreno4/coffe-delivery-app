# System Design Document (SDD) - Coffee Delivery App

Este documento serve como especificação técnica de engenharia e guia de contexto para inteligências artificiais (Blackbox AI, ChatGPT, Claude) gerarem o código da aplicação de forma cirúrgica, modular e padronizada.

---

## 🛠️ Stack Tecnológica & Regras de Arquitetura
- **Core:** Vite + React + TypeScript (Strict Mode)
- **Estilização:** Styled Components (Utilizando `defaultTheme` injetado pelo provider)
- **Gerenciamento de Estado:** ContextAPI + `useReducer` para o fluxo global do carrinho
- **Formulários & Validação:** React Hook Form + Zod
- **Persistência:** LocalStorage integrado ao ciclo de vida do Reducer
- **Padrão de Código:** Componentização semântica (HTML5), imutabilidade rigorosa, tipagem forte no TypeScript, sem uso de `any`.

---

## 🎨 Design Tokens (Tema base já configurado)
```typescript
colors: {
  'brand-purple-dark': '#4B2995', 'brand-purple': '#8047F8', 'brand-purple-light': '#EBE5F9',
  'brand-yellow-dark': '#C47F17', 'brand-yellow': '#DBAC2C', 'brand-yellow-light': '#F1E9C9',
  'base-title': '#272221', 'base-subtitle': '#403937', 'base-text': '#574F4D',
  'base-label': '#8D8686', 'base-hover': '#E6E5E5', 'base-button': '#E6E5E5',
  'base-input': '#EDEDED', 'base-card': '#F3F2F2', 'base-background': '#FAFAFA', 'white': '#FFFFFF'
}
