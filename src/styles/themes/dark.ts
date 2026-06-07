export const darkTheme = {
  colors: {
    /* ── Brand (idêntico ao light — preserva identidade visual) ──────── */
    'brand-purple-dark': '#4B2995',
    'brand-purple': '#8047F8',
    'brand-purple-light': '#EBE5F9',

    'brand-yellow-dark': '#C47F17',
    'brand-yellow': '#DBAC2C',
    'brand-yellow-light': '#F1E9C9',

    /* ── Base (invertido harmonicamente para dark mode) ──────────────── */
    'base-title': '#FFFFFF',
    'base-subtitle': '#E1E1E6',
    'base-text': '#C4C4CC',
    'base-label': '#7C7C8A',
    'base-hover': '#41414A',
    'base-button': '#323238',
    'base-input': '#121214',
    'base-card': '#202024',
    'base-background': '#121214',

    /*
     * white: '#121214' inverte elementos que usavam branco fixo sobre
     * fundos neutros (ex: texto do CartCount badge, ícones de benefício).
     * Elementos sobre fundos coloridos (brand-yellow-dark, brand-purple)
     * continuam legíveis pois o contraste é garantido pela cor de fundo.
     */
    white: '#121214',
  },
} as const
