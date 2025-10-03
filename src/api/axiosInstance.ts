import {
  BASE_URL,
  getCurrentAccessToken,
  getCurrentRefreshToken,
  logout,
  REFRESH_TOKEN_URL,
  setRefreshedTokens,
} from './apiStorage'
import {createAxiosClient} from './axiosClient'

// * CALL CREATE AXIOS CLIENT TO MAKE REQUEST
export const axiosInstance = createAxiosClient({
  options: {
    baseURL: BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  },
  getCurrentAccessToken,
  getCurrentRefreshToken,
  refreshTokenUrl: REFRESH_TOKEN_URL,
  logout,
  setRefreshedTokens,
})
