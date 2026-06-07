import 'styled-components'

/*
 * Definimos DefaultTheme manualmente com string em vez de usar
 * `typeof defaultTheme`, pois o darkTheme tem valores literais diferentes.
 * Isso mantém o IntelliSense completo das chaves (autocomplete de nomes)
 * sem travar os valores em literais específicos do light theme.
 */
declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      'brand-purple-dark': string
      'brand-purple': string
      'brand-purple-light': string

      'brand-yellow-dark': string
      'brand-yellow': string
      'brand-yellow-light': string

      'base-title': string
      'base-subtitle': string
      'base-text': string
      'base-label': string
      'base-hover': string
      'base-button': string
      'base-input': string
      'base-card': string
      'base-background': string
      white: string
    }
  }
}
