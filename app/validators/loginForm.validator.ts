import type { LoginFormState } from '~/stores/useLoginFormStore'

export type LoginFormErrors = Partial<
  Record<keyof LoginFormState | 'general', string>
>

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validateEmail = (email: string): string => {
  const trimmedEmail = email.trim()

  if (!trimmedEmail) {
    return 'El correo es obligatorio.'
  }

  if (!emailRegex.test(trimmedEmail)) {
    return 'Ingresa un correo válido.'
  }

  return ''
}

const validatePassword = (password: string): string => {
  const trimmedPassword = password.trim()

  if (!trimmedPassword) {
    return 'La contraseña es obligatoria.'
  }

  if (trimmedPassword.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres'
  }

  return ''
}

export const validateLoginFormField = (
  field: keyof LoginFormState,
  form: LoginFormState,
): string => {
  const validators: Record<keyof LoginFormState, () => string> = {
    email: () => validateEmail(form.email),
    password: () => validatePassword(form.password),
    remember: () => '',
  }

  return validators[field]()
}

export const validateLoginForm = (form: LoginFormState): LoginFormErrors => {
  const fields = Object.keys(form) as Array<keyof LoginFormState>
  const errors: LoginFormErrors = {}

  fields.forEach(field => {
    if (field === 'remember') return

    const error = validateLoginFormField(field, form)

    if (error) {
      errors[field] = error
    }
  })

  return errors
}

export const isLoginFormValid = (errors: LoginFormErrors): boolean => {
  return Object.keys(errors).length === 0
}
