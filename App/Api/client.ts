import axios from 'axios'

const API_BASE = 'https://k8s.mectest.ru/test-app'

export const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const setAuthToken = (userId: string) => {
  apiClient.defaults.headers.common['Authorization'] = `Bearer ${userId}`
}

export const initAuth = () => {
  const testUserId = '550e8400-e29b-41d4-a716-446655440000'
  setAuthToken(testUserId)
  return testUserId
}
