/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react'
// import {getDataFromStorage} from '~/utils/storageData'
// import {responseToBooleanForObject} from '~/utils/checkValueForStorage'
// import {ACCOUNT_TYPE, STORAGE_KEY} from '~/api/common/secretKeys'
import * as LocalAuthentication from 'expo-local-authentication'

import {ACCOUNT_TYPE, STORAGE_KEY} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {responseToBooleanForObject} from '#/utils/checkValueForStorage'

const AuthContext = React.createContext<{
  canUseLock: boolean
  canUseBiometric: boolean
  selectAccount: string
  timeForInactivity: number
}>({
  canUseLock: false,
  canUseBiometric: false,
  selectAccount: 'PersonalAccount',
  timeForInactivity: 30000,
})

const AuthControlContext = React.createContext<{
  setCanUseLock: (value: boolean) => void
  setCanUseBiometric: (value: boolean) => void
  checkBiometrics: () => void
  setSelectAccount: (value: string) => void
  setTimeForInactivity: (value: number) => void
}>({
  setCanUseLock: () => {},
  setCanUseBiometric: () => {},
  checkBiometrics: () => {},
  setSelectAccount: () => {},
  setTimeForInactivity: () => {},
})

export function Provider({children}: React.PropsWithChildren<{}>) {
  const [canUseLock, setCanUseLock] = useState(false)
  const [canUseBiometric, setCanUseBiometric] = useState(false)
  const [selectAccount, setSelectAccount] = useState('PersonalAccount')
  const [timeForInactivity, setTimeForInactivity] = useState(30000)
  const secure = getSecureStorage()

  async function checkLock() {
    const storageKeyRes = await secure.get(STORAGE_KEY)
    const requiredKeys = ['refreshToken', 'accessToken']
    const isAuthenticated = responseToBooleanForObject(
      storageKeyRes,
      requiredKeys,
    )
    setCanUseLock(isAuthenticated)
  }

  // check whether user has biometrics and want extra security
  async function checkBiometrics() {
    const isBiometricAvailable = await LocalAuthentication.hasHardwareAsync()
    const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)
    const userWantExtraSecurity = await secure.get(
      `${accountInfo?.userID}-userWantExtraSecurity`,
    )

    if (userWantExtraSecurity && isBiometricAvailable) {
      setCanUseBiometric(true)
    } else {
      setCanUseBiometric(false)
    }
  }

  useEffect(() => {
    checkLock()
    checkBiometrics()
  }, [])

  const state = React.useMemo(
    () => ({
      canUseLock,
      canUseBiometric,
      selectAccount,
      timeForInactivity,
    }),
    [canUseLock, canUseBiometric, selectAccount, timeForInactivity],
  )

  const methods = React.useMemo(
    () => ({
      setCanUseLock,
      setCanUseBiometric,
      checkBiometrics,
      setSelectAccount,
      setTimeForInactivity,
    }),
    [
      setCanUseLock,
      setCanUseBiometric,
      checkBiometrics,
      setSelectAccount,
      setTimeForInactivity,
    ],
  )

  return (
    <AuthContext.Provider value={state}>
      <AuthControlContext.Provider value={methods}>
        {children}
      </AuthControlContext.Provider>
    </AuthContext.Provider>
  )
}

export function useAuthSelector() {
  return React.useContext(AuthContext)
}

export function useAuthSelectorControls() {
  return React.useContext(AuthControlContext)
}
