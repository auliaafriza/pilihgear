export interface ApiResponse<T> {
  data: T | null
  statusCode: number
  responseHeader: { statusCode: number; error: string; errorCode: string; message: string }
  _: unknown[]
}
