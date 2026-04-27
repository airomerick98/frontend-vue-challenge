import type {
    DocumentType,
    RegisterFormState,
  } from '~/stores/useRegisterFormStore'
  
  export type RegisterFormErrors = Partial<
    Record<keyof RegisterFormState | 'general', string>
  >
  
  const validateFullName = (fullName: string): string => {
    const trimmedFullName = fullName.trim()
  
    if (!trimmedFullName) {
      return 'Ingresa tus nombres completos'
    }
  
    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/.test(trimmedFullName)) {
      return 'El nombre no debe contener números ni caracteres especiales'
    }
  
    return ''
  }
  
  const validateDocumentType = (documentType: DocumentType): string => {
    if (!documentType) {
      return 'Selecciona un tipo de documento'
    }
  
    return ''
  }
  
  const validateDocumentNumber = (
    documentType: DocumentType,
    documentNumber: string,
  ): string => {
    const trimmedDocumentNumber = documentNumber.trim()
  
    if (!trimmedDocumentNumber) {
      return 'Ingresa tu número de documento'
    }
  
    if (documentType === 'DNI' && !/^\d{8}$/.test(trimmedDocumentNumber)) {
      return 'El DNI debe tener 8 dígitos'
    }
  
    if (documentType === 'CE' && !/^\d{9}$/.test(trimmedDocumentNumber)) {
      return 'El CE debe tener 9 dígitos'
    }
  
    if (
      documentType === 'PASAPORTE' &&
      !/^[A-Za-z0-9]{8,15}$/.test(trimmedDocumentNumber)
    ) {
      return 'El pasaporte debe tener entre 8 y 15 caracteres'
    }
  
    return ''
  }
  
  const validatePhone = (phone: string): string => {
    const trimmedPhone = phone.trim()
  
    if (!trimmedPhone) {
      return 'Ingresa tu número de celular'
    }
  
    if (!/^\d{9}$/.test(trimmedPhone)) {
      return 'El celular debe tener 9 dígitos'
    }
  
    return ''
  }
  
  const validateBirthDate = (birthDate: string): string => {
    if (!birthDate) {
      return 'Ingresa tu fecha de nacimiento'
    }
  
    const currentDate = new Date()
    const selectedDate = new Date(birthDate)
  
    let age = currentDate.getFullYear() - selectedDate.getFullYear()
    const monthDifference = currentDate.getMonth() - selectedDate.getMonth()
    const dayDifference = currentDate.getDate() - selectedDate.getDate()
  
    if (monthDifference < 0 || (monthDifference === 0 && dayDifference < 0)) {
      age -= 1
    }
  
    if (age < 18) {
      return 'Debes ser mayor de edad para registrarte'
    }
  
    return ''
  }
  
  const validateBankAccountNumber = (bankAccountNumber: string): string => {
    const trimmedBankAccountNumber = bankAccountNumber.trim()
  
    if (!trimmedBankAccountNumber) {
      return 'Ingresa tu número de cuenta bancaria'
    }
  
    if (!/^\d+$/.test(trimmedBankAccountNumber)) {
      return 'El número de cuenta solo debe contener dígitos'
    }
  
    return ''
  }
  
  const validateAcceptedTerms = (acceptedTerms: boolean): string => {
    if (!acceptedTerms) {
      return 'Debes aceptar los términos y condiciones'
    }
  
    return ''
  }
  
  const validateAcceptedPersonalDataPolicy = (
    acceptedPersonalDataPolicy: boolean,
  ): string => {
    if (!acceptedPersonalDataPolicy) {
      return 'Debes aceptar la política de tratamiento de datos personales'
    }
  
    return ''
  }
  
  export const validateRegisterFormField = (
    field: keyof RegisterFormState,
    form: RegisterFormState,
  ): string => {
    const validators: Record<keyof RegisterFormState, () => string> = {
      fullName: () => validateFullName(form.fullName),
      documentType: () => validateDocumentType(form.documentType),
      documentNumber: () =>
        validateDocumentNumber(form.documentType, form.documentNumber),
      phone: () => validatePhone(form.phone),
      birthDate: () => validateBirthDate(form.birthDate),
      bankAccountNumber: () => validateBankAccountNumber(form.bankAccountNumber),
      acceptedTerms: () => validateAcceptedTerms(form.acceptedTerms),
      acceptedPersonalDataPolicy: () =>
        validateAcceptedPersonalDataPolicy(form.acceptedPersonalDataPolicy),
      status: () => '',
    }
  
    return validators[field]()
  }
  
  export const validateRegisterForm = (
    form: RegisterFormState,
  ): RegisterFormErrors => {
    const fields = Object.keys(form) as Array<keyof RegisterFormState>
    const errors: RegisterFormErrors = {}
  
    fields.forEach(field => {
      const error = validateRegisterFormField(field, form)
  
      if (error) {
        errors[field] = error
      }
    })
  
    return errors
  }
  
  export const isRegisterFormValid = (errors: RegisterFormErrors): boolean => {
    return Object.keys(errors).length === 0
  }
