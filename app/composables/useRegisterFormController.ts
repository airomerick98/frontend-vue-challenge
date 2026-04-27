import { storeToRefs } from 'pinia'
import type { RegisterFormState } from '~/stores/useRegisterFormStore'
import {
  isRegisterFormValid,
  validateRegisterForm,
  validateRegisterFormField,
  type RegisterFormErrors,
} from '~/validators/registerForm.validator'

type RegisterApiError = {
  name?: string
  title?: string
  message?: string
}

type RegisterApiResponse =
  | { success: true }
  | { success: false; data: RegisterApiError }

const mockRegisterApi = async (
  payload: RegisterFormState,
): Promise<RegisterApiResponse> => {
  await new Promise(resolve => setTimeout(resolve, 1000))

  if (payload.documentType === 'DNI' && payload.documentNumber.trim() === '12345678') {
    return {
      success: false,
      data: {
        name: 'DUPLICATE_DNI',
        title: 'DNI en uso',
        message: 'El número de documento registrado ya está en uso.',
      },
    }
  }

  if (payload.phone.trim() === '999999999') {
    return {
      success: false,
      data: {
        name: 'DUPLICATE_PHONE',
        title: 'Celular en uso',
        message: 'El número de celular registrado ya está en uso.',
      },
    }
  }

  return { success: true }
}

type ApiErrorResponse = {
  data?: {
    code?: string
    message?: string
  }
}

export const useRegisterFormController = () => {
  const registerFormStore = useRegisterFormStore()

  const {
    fullName,
    documentType,
    documentNumber,
    phone,
    birthDate,
    bankAccountNumber,
    acceptedTerms,
    acceptedPersonalDataPolicy,
    status,
  } = storeToRefs(registerFormStore)

  const errors = reactive<RegisterFormErrors>({})
  const isSubmitting = ref(false)

  const documentOptions = [
    {
      label: 'DNI',
      value: 'DNI',
    },
    {
      label: 'Carné de Extranjería',
      value: 'CE',
    },
    {
      label: 'Pasaporte',
      value: 'PASAPORTE',
    },
  ]

  const form = computed<RegisterFormState>(() => ({
    fullName: fullName.value,
    documentType: documentType.value,
    documentNumber: documentNumber.value,
    phone: phone.value,
    birthDate: birthDate.value,
    bankAccountNumber: bankAccountNumber.value,
    acceptedTerms: acceptedTerms.value,
    acceptedPersonalDataPolicy: acceptedPersonalDataPolicy.value,
    status: status.value,
  }))

  const setFieldError = (
    field: keyof RegisterFormState,
    error: string,
  ) => {
    if (error) {
      errors[field] = error
      return
    }

    delete errors[field]
  }

  const validateField = (field: keyof RegisterFormState) => {
    const error = validateRegisterFormField(field, form.value)
    setFieldError(field, error)
  }

  const validateAllFields = () => {
    const validationErrors = validateRegisterForm(form.value)

    Object.keys(errors).forEach(field => {
      delete errors[field as keyof RegisterFormErrors]
    })

    Object.assign(errors, validationErrors)

    return isRegisterFormValid(validationErrors)
  }

  const setApiError = (error: unknown) => {
    const apiError = error as ApiErrorResponse
    const errorCode = apiError.data?.code

    if (errorCode === 'DOCUMENT_ALREADY_EXISTS') {
      errors.documentNumber = 'El número de documento ya se encuentra registrado'
      return
    }

    if (errorCode === 'PHONE_ALREADY_EXISTS') {
      errors.phone = 'El celular ya se encuentra registrado'
      return
    }

    errors.general = 'Ocurrió un error al procesar la solicitud. Inténtalo nuevamente'
  }

  watch(fullName, () => validateField('fullName'))

  watch(documentType, () => {
    validateField('documentType')
    validateField('documentNumber')
  })

  watch(documentNumber, () => validateField('documentNumber'))

  watch(phone, () => validateField('phone'))

  watch(birthDate, () => validateField('birthDate'))

  watch(bankAccountNumber, () => validateField('bankAccountNumber'))

  watch(acceptedTerms, () => validateField('acceptedTerms'))

  watch(acceptedPersonalDataPolicy, () => {
    validateField('acceptedPersonalDataPolicy')
  })

  const onSubmit = async () => {
    delete errors.general

    const isValid = validateAllFields()

    if (!isValid) {
      return
    }

    try {
      isSubmitting.value = true

      const response = await mockRegisterApi(form.value)

      if (!response.success) {
        const errorName = response.data.name
        if (errorName === 'DUPLICATE_DNI') {
          errors.documentNumber = response.data.message || response.data.title || 'DNI en uso'
          return
        }

        if (errorName === 'DUPLICATE_PHONE') {
          errors.phone = response.data.message || response.data.title || 'Celular en uso'
          return
        }

        errors.general =
          response.data.message ||
          response.data.title ||
          'Ocurrió un error al procesar la solicitud. Inténtalo nuevamente'
        return
      }

      registerFormStore.markSuccess()
    } catch (error: unknown) {
      setApiError(error)
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    fullName,
    documentType,
    documentNumber,
    phone,
    birthDate,
    bankAccountNumber,
    acceptedTerms,
    acceptedPersonalDataPolicy,
    documentOptions,
    status,
    errors,
    isSubmitting,
    onSubmit,
    startOver: registerFormStore.startOver,
  }
}
