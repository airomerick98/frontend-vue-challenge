// Tipo base TC

export interface ExchangeTC {

    bid: number
    ask: number
  
  }
  
  // Estado operación
  
  export interface ExchangeOperation {
  
    operate: boolean
    msg: string
  
  }
  
  // Ahorro
  
  export interface ExchangeSavings {
  
    amount: string
    currency: string
  
  }
  
  // Respuesta Calculator
  
  export interface ExchangeCalculationResponse {
  
    rate: number
  
    exchange: number
  
    tc: ExchangeTC
  
    data: ExchangeOperation
  
    savings: ExchangeSavings
  
  }
  
  // Respuesta Current Rate
  
  export interface ExchangeRateCurrent {
  
    bid: number
  
    bidChange: number
  
    ask: number
  
    askChange: number
  
    date: string
  
    author: string
  
    created: string
  
  }