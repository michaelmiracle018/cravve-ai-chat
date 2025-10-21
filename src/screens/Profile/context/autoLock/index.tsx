/* eslint-disable react-hooks/exhaustive-deps */
import React, {useEffect, useState} from 'react'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {ACCOUNT_TYPE} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {type TimerProps} from '#/types'

const AutoLockContext = React.createContext<{
  autoLockTime: TimerProps
}>({
  autoLockTime: {label: `3 Minutes`, value: '3min', time: 3},
})

const AutoLockControlContext = React.createContext<{
  setAutoLockTime: (value: TimerProps) => Promise<void>
  loadAutoLockSetting: () => Promise<void>
  setAutoLockTimeState: (value: TimerProps) => void
}>({
  setAutoLockTime: async () => {},
  loadAutoLockSetting: async () => {},
  setAutoLockTimeState: () => {},
})

export function Provider({children}: React.PropsWithChildren<{}>) {
  const {_} = useLingui()

  const [autoLockTime, setAutoLockTimeState] = useState<TimerProps>({
    label: _(msg`3 Minutes`),
    value: '3min',
    time: 3,
  })
  const secure = getSecureStorage()

  // Load from AsyncStorage
  const loadAutoLockSetting = async () => {
    try {
      const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)

      const saved = secure.get<any>(`${accountInfo?.userID}-autoLockTime`)
      console.log(saved, 'SAVED')

      if (saved) setAutoLockTimeState(saved as TimerProps)
    } catch (e) {
      return
    }
  }

  // Save new value
  const setAutoLockTime = async (value: TimerProps) => {
    try {
      setAutoLockTimeState(value)
      const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)
      secure.set(`${accountInfo?.userID}-autoLockTime`, value)
    } catch (e) {
      return
    }
  }

  useEffect(() => {
    loadAutoLockSetting()
  }, [])

  const state = React.useMemo(
    () => ({
      autoLockTime,
    }),
    [autoLockTime],
  )

  const methods = React.useMemo(
    () => ({
      setAutoLockTime,
      loadAutoLockSetting,
      setAutoLockTimeState,
    }),
    [setAutoLockTime, loadAutoLockSetting, setAutoLockTimeState],
  )

  return (
    <AutoLockContext.Provider value={state}>
      <AutoLockControlContext.Provider value={methods}>
        {children}
      </AutoLockControlContext.Provider>
    </AutoLockContext.Provider>
  )
}

export function useAutoLockSelector() {
  return React.useContext(AutoLockContext)
}

export function useAutoLockControls() {
  return React.useContext(AutoLockControlContext)
}
