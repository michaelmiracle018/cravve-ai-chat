import {create} from 'zustand'

import {ACCOUNT_TYPE, STORAGE_KEY} from '#/api/common/secretKeys'
import {responseToBooleanForObject} from '#/utils/checkValueForStorage'
import {responseInfo} from '#/utils/responseData'
import {getSecureStorage} from '../App.native'
const secure = getSecureStorage()
export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

type AccountType = {
  accountType: string
  userID: string
  firstName: string
  lastName: string
  userEmail: string
}

interface AuthState {
  // state
  value: number
  isLoadingAuth: boolean
  isUserAuthenticated: boolean
  getUserAccountType: null | AccountType | any
  isLoadingUserAccount: boolean
  showMainModal: boolean
  isUserVerified: boolean
  isSessionExpired: boolean

  // actions
  authenticateUser: () => Promise<void>
  logUserOut: () => Promise<void>
  userAccountType: () => Promise<void>
  removeUserAccountType: () => Promise<void>
  toggleShowModal: () => void
  toggleUserVerificationAndSessionModal: (payload: {
    showMainModal: boolean
    userKycVerified?: boolean
    sessionExpired?: boolean
  }) => void
}

export const useAuthStore = create<AuthState>(set => ({
  // initial state
  value: 0,
  isLoadingAuth: false,
  isUserAuthenticated: false,
  getUserAccountType: null,
  isLoadingUserAccount: false,
  showMainModal: false,
  isUserVerified: false,
  isSessionExpired: false,

  // async actions
  authenticateUser: async () => {
    set({isLoadingAuth: true})
    try {
      const res = await secure.get(STORAGE_KEY)
      const requiredKeys = ['refreshToken', 'accessToken']
      const newRes = responseToBooleanForObject(res, requiredKeys)
      set({isUserAuthenticated: newRes})
    } catch (err) {
      set({isUserAuthenticated: false})
    } finally {
      set({isLoadingAuth: false})
    }
  },

  logUserOut: async () => {
    set({isLoadingAuth: true})
    try {
      const res = secure.delete(STORAGE_KEY)
      const requiredKeys = ['refreshToken', 'accessToken']
      const newRes = responseToBooleanForObject(res, requiredKeys)
      set({isUserAuthenticated: newRes})
    } catch (error) {
      console.error(error)
    } finally {
      set({isLoadingAuth: false})
    }
  },

  userAccountType: async () => {
    set({isLoadingUserAccount: true})
    try {
      const response = await secure.get(ACCOUNT_TYPE)
      set({getUserAccountType: response as AccountType})
    } catch (error) {
      console.error(error)
    } finally {
      set({isLoadingUserAccount: false})
    }
  },

  removeUserAccountType: async () => {
    set({isLoadingUserAccount: true})
    try {
      const response = secure.delete(ACCOUNT_TYPE)
      const data = responseInfo(response)
      set({getUserAccountType: data as any})
    } catch (error) {
      console.error(error)
    } finally {
      set({isLoadingUserAccount: false})
    }
  },

  // sync actions
  toggleShowModal: () => {
    set({showMainModal: false})
  },

  toggleUserVerificationAndSessionModal: payload => {
    set(() => {
      const updates: Partial<AuthState> = {}
      if (payload.userKycVerified) {
        updates.showMainModal = payload.showMainModal
        updates.isUserVerified = payload.userKycVerified
      }
      if (payload.sessionExpired) {
        updates.showMainModal = payload.showMainModal
        updates.isSessionExpired = payload.sessionExpired
      }
      return updates
    })
  },
}))
