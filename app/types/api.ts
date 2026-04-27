export type APIErrorName =
  | 'DUPLICATE_DNI'
  | 'INVALID_PHONE'
  | 'SERVER_ERROR'

export interface APIError {
  success: false
  data: {
    name: APIErrorName
    title: string
    message: string

  }

}