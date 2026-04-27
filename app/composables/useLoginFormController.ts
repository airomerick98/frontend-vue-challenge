import { storeToRefs } from 'pinia'
import type { LoginFormState } from '~/stores/useLoginFormStore'
import {
  isLoginFormValid,
  validateLoginForm,
  validateLoginFormField,
  type LoginFormErrors,
} from '~/validators/loginForm.validator'

type LoginApiError = {
  name?: string
  title?: string
  message?: string
}

type LoginApiResponse =
  | { success: true; data: { email: string } }
  | { success: false; data: LoginApiError }

const mockLoginApi = async (payload: { email: string; password: string }): Promise<LoginApiResponse> => {
  await new Promise(resolve => setTimeout(resolve, 1000))

  const isInvalid =
    payload.email.trim().toLowerCase() === 'invalid@kambista.com' ||
    payload.password !== '123456'

  if (isInvalid) {
    return {
      success: false,
      data: {
        name: 'INVALID_CREDENTIALS',
        title: 'Credenciales inválidas',
        message: 'El correo o la contraseña son incorrectos.',
      },
    }
  }

  return {
    success: true,
    data: {
      email: payload.email.trim(),
    },
  }
}

export const useLoginFormController = () => {
  const authStore = useAuthStore()
  const loginFormStore = useLoginFormStore()

  const { email, password, remember } = storeToRefs(loginFormStore)

  const errors = reactive<LoginFormErrors>({})
  const isSubmitting = ref(false)
  const hasTriedSubmit = ref(false)

  const form = computed<LoginFormState>(() => ({
    email: email.value,
    password: password.value,
    remember: remember.value,
  }))

  const setFieldError = (field: keyof LoginFormState, error: string) => {
    if (error) {
      errors[field] = error
      return
    }

    delete errors[field]
  }

  const validateField = (field: keyof LoginFormState) => {
    if (field === 'remember') return

    if (!hasTriedSubmit.value) {
      if (field === 'email' && !email.value.trim()) {
        setFieldError(field, '')
        return
      }

      if (field === 'password' && !password.value.trim()) {
        setFieldError(field, '')
        return
      }
    }

    const error = validateLoginFormField(field, form.value)
    setFieldError(field, error)
  }

  const validateAllFields = () => {
    const validationErrors = validateLoginForm(form.value)

    Object.keys(errors).forEach((field) => {
      delete errors[field as keyof LoginFormErrors]
    })

    Object.assign(errors, validationErrors)

    return isLoginFormValid(validationErrors)
  }

  watch(email, () => validateField('email'))
  watch(password, () => validateField('password'))

  const onSubmit = async () => {
    delete errors.general
    hasTriedSubmit.value = true

    const isValid = validateAllFields()
    if (!isValid) return

    try {
      isSubmitting.value = true

      const response = await mockLoginApi({
        email: email.value,
        password: password.value,
      })

      if (!response.success) {
        errors.general = response.data.message || response.data.title || 'Credenciales inválidas.'
        return
      }

      authStore.login(response.data.email)
      await navigateTo('/home')
    } catch {
      errors.general = 'Ocurrió un error al iniciar sesión. Inténtalo nuevamente.'
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    email,
    password,
    remember,
    errors,
    isSubmitting,
    onSubmit,
  }
}
