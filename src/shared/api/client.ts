import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  // Content-Type не фиксируем: для объектов Axios сам ставит application/json,
  // а для FormData — multipart/form-data с boundary (иначе файл уйдёт как `{}`).
  // Сессия хранится в httponly-cookie `ipartnyor_token`, поэтому cookies
  // отправляются всегда — в том числе если VITE_API_URL указывает на другой origin.
  withCredentials: true,
})
