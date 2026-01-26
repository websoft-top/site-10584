export type ApiEnvelope<T = unknown> = {
  code?: number
  message?: string
  msg?: string
  data?: T
} & Record<string, unknown>

