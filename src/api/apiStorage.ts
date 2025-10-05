import {responseToBooleanForObject} from '#/utils/checkValueForStorage'
import {getSecureStorage} from '../App.native'
import {STORAGE_KEY} from './common/secretKeys'
const secure = getSecureStorage()
export interface AuthTokens {
  accessToken: string
  refreshToken: string
}
export const SECRET_KEY_1 = process.env.EXPO_PUBLIC_APP_SECRET_KEY_1

// * BASE URL
// export const BASE_URL =
//   process.env.NODE_ENV === 'production'
//     ? process.env.EXPO_PUBLIC_API_PROD_BASE_URL
//     : 'https://35c1c798ca28.ngrok-free.app/v1'
//  process.env.EXPO_PUBLIC_API_DEV_BASE_URL

// export const REFRESH_TOKEN_URL = `${BASE_URL}/auth/refresh`

// * SET AUTHENTICATED TOKENS HERE FOR BOTH REFRESH AND ACCESS TOKEN
export const setAuthTokens = async (tokens: any) => {
  secure.set(STORAGE_KEY, tokens)
}

//* SET AUTHENTICATED TOKENS HERE
export const getAuthTokens = () => {
  const tokens = secure.get<AuthTokens>(STORAGE_KEY)
  return tokens
}
// * GET CURRENT REFRESH TOKEN
export const getCurrentRefreshToken = async () => {
  const tokens = getAuthTokens()
  if (tokens) return tokens.refreshToken
  return null
}

// * GET CURRENT ACCESS TOKEN

export const getCurrentAccessToken = async () => {
  const tokens = getAuthTokens()
  return responseToBooleanForObject(tokens) ? tokens?.accessToken : null
}

// * SET NEW REFRESH ACCESS TOKEN

export async function setRefreshedTokens(tokens: any) {
  await setAuthTokens(tokens)
}

export const clearAuthTokens = async () => secure.delete(STORAGE_KEY)

// * CLEAR TOKENS TO LOGOUT USER
export async function logout() {
  await clearAuthTokens()
}
