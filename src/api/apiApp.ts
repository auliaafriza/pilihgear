import axios, { type AxiosInstance } from "axios"
import { onResponseError, onResponseSuccess } from "./interceptors"

const apiApp: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_APP_API_URI,
  timeout: 10_000,
  timeoutErrorMessage: "Request timed out. The server took too long to respond",
})

apiApp.interceptors.response.use(onResponseSuccess, onResponseError("App Service"))

export { apiApp }
