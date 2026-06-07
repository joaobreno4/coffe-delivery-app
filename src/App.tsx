import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'

import { defaultTheme } from './styles/themes/default'
import { darkTheme } from './styles/themes/dark'
import { GlobalStyle } from './styles/global'
import { ThemeModeProvider, useThemeMode } from './contexts/ThemeModeContext'
import { CartContextProvider } from './contexts/CartContext'
import { Router } from './routes/Router'

/*
 * ThemedApp é um componente interno que consome o ThemeModeContext
 * (já disponível pois está dentro do ThemeModeProvider) e passa o
 * tema correto para o ThemeProvider do styled-components de forma dinâmica.
 *
 * Essa separação é necessária porque o ThemeProvider precisa estar
 * abaixo do ThemeModeProvider na árvore para poder ler o contexto.
 */
function ThemedApp() {
  const { theme } = useThemeMode()
  const currentTheme = theme === 'dark' ? darkTheme : defaultTheme

  return (
    <ThemeProvider theme={currentTheme}>
      <CartContextProvider>
        <GlobalStyle />
        <Router />
      </CartContextProvider>
    </ThemeProvider>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ThemeModeProvider>
        <ThemedApp />
      </ThemeModeProvider>
    </BrowserRouter>
  )
}

export default App
