import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: 'Baloo 2', cursive;
    font-weight: 700;
  }

  body,
  input,
  textarea,
  button {
    font-family: 'Roboto', sans-serif;
    font-weight: 400;
  }

  /*
   * Aplicar background e cor no html E no body garante que o canvas raiz
   * do navegador (elemento <html>) também receba a cor clara do tema,
   * eliminando a faixa preta/escura no overscroll/scroll bounce em iOS,
   * macOS e navegadores com modo escuro do sistema ativo.
   */
  html,
  body {
    background-color: ${({ theme }) => theme.colors['base-background']};
    color: ${({ theme }) => theme.colors['base-text']};
    -webkit-font-smoothing: antialiased;
  }
`
