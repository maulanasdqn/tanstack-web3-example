export type SingleResponse<T> = {
  data: T
  message: string
}

export type ListResponse<T> = {
  data: T[]
  count: number
}
