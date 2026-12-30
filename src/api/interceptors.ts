import type { AxiosError, AxiosResponse } from "axios"
import type { ApiResponse } from "@/lib/interfaces/api"

export const onResponseSuccess = (response: AxiosResponse) => response.data

export const onResponseError = (serviceName: string) => (error: AxiosError<ApiResponse<unknown>>) => {
  console.error(`[${serviceName}]`, error.message)
  return Promise.reject(error)
}
