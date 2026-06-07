import styled, { css } from 'styled-components'

interface InputFieldProps {
  $hasError: boolean
}

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
`

export const InputField = styled.input<InputFieldProps>`
  width: 100%;
  padding: 0.75rem;
  border-radius: 4px;
  border: 1px solid ${({ theme }) => theme.colors['base-button']};
  background-color: ${({ theme }) => theme.colors['base-input']};

  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors['base-text']};

  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: ${({ theme }) => theme.colors['base-label']};
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors['brand-yellow-dark']};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors['brand-yellow-light']};
  }

  ${({ $hasError }) =>
    $hasError &&
    css`
      border-color: #e53e3e;
      box-shadow: 0 0 0 2px rgba(229, 62, 62, 0.15);

      &:focus {
        border-color: #e53e3e;
        box-shadow: 0 0 0 2px rgba(229, 62, 62, 0.25);
      }
    `}
`

export const InputErrorMessage = styled.span`
  font-size: 0.75rem;
  font-weight: 400;
  color: #e53e3e;
  line-height: 1.3;
`
