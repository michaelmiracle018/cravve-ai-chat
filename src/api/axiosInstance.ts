import {
  getCurrentAccessToken,
  getCurrentRefreshToken,
  logout,
  setRefreshedTokens,
} from './apiStorage'
import {createAxiosClient} from './axiosClient'
import {BASE_URL, REFRESH_TOKEN_URL} from './common/secretKeys'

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
