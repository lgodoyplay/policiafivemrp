export type ApiResponse<T> = {
  data: T
  error?: string
}

export type EmptyState = {
  title: string
  description: string
}
