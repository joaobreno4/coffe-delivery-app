import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

import { InputErrorMessage, InputField, InputWrapper } from './styles'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error, ...rest }, ref) => {
    return (
      <InputWrapper>
        <InputField ref={ref} $hasError={!!error} {...rest} />
        {error && <InputErrorMessage role="alert">{error}</InputErrorMessage>}
      </InputWrapper>
    )
  },
)

Input.displayName = 'Input'
