/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react'

import {ACCOUNT_TYPE} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'

const ProfileContext = React.createContext<{
  checked: boolean
  userWantPin: boolean
}>({
  checked: false,
  userWantPin: false,
})

const ProfileControlContext = React.createContext<{
  setChecked: (value: boolean) => void
  getUserSecurityData: () => void
  setUseWantPin: (value: boolean) => void
  getUserPinData: () => void
}>({
  setChecked: () => {},
  getUserSecurityData: () => {},
  setUseWantPin: () => {},
  getUserPinData: () => {},
})

export function Provider({children}: React.PropsWithChildren<{}>) {
  const [checked, setChecked] = useState(false)
  const [userWantPin, setUseWantPin] = useState(false)
  const secure = getSecureStorage()

  const getUserSecurityData = async () => {
    const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)

    const userWantExtraSecurity = secure.get<any>(
      `${accountInfo?.userID}-userWantExtraSecurity`,
    )

    setChecked(userWantExtraSecurity)
  }

  const getUserPinData = async () => {
    const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)

    const userWantPinSecurity = await secure.get<any>(
      `${accountInfo?.userID}-userWantPinSecurity`,
    )

    setUseWantPin(userWantPinSecurity)
  }

  useEffect(() => {
    getUserSecurityData()
    getUserPinData()
  }, [])

  const state = React.useMemo(
    () => ({
      checked,
      userWantPin,
    }),
    [checked, userWantPin],
  )

  const methods = React.useMemo(
    () => ({
      setChecked,
      getUserSecurityData,
      setUseWantPin,
      getUserPinData,
    }),
    [setChecked, getUserSecurityData, setUseWantPin, getUserPinData],
  )

  return (
    <ProfileContext.Provider value={state}>
      <ProfileControlContext.Provider value={methods}>
        {children}
      </ProfileControlContext.Provider>
    </ProfileContext.Provider>
  )
}

export function useProfileSelector() {
  return React.useContext(ProfileContext)
}

export function useProfileSelectorControls() {
  return React.useContext(ProfileControlContext)
}
