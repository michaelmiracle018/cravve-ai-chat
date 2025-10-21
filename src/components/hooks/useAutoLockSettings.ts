/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useEffect} from 'react'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {useAutoLockControls} from '#/screens/Profile/context/autoLock'
import {ACCOUNT_TYPE} from '#/api/common/secretKeys'
import {getSecureStorage} from '#/App.native'
import {type TimerProps} from '#/types'

export function useLoadAutoLockSetting() {
  const secure = getSecureStorage()
  const {setAutoLockTime, setAutoLockTimeState} = useAutoLockControls()
  const {_} = useLingui()

  useEffect(() => {
    const loadAutoLockSetting = async () => {
      try {
        const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)
        // if (!accountInfo?.userID) return

        const saved = secure.get<TimerProps>(
          `${accountInfo?.userID}-autoLockTime`,
        )
        console.log(saved, 'HJJJJ')

        if (saved) setAutoLockTime(saved)
      } catch (e) {
        setAutoLockTimeState({
          label: _(msg`3 Minutes`),
          value: '3min',
          time: 3,
        })
      }
    }

    loadAutoLockSetting()
  }, [])
}

export function useAutoLockTime() {
  const secure = getSecureStorage()
  const {setAutoLockTimeState} = useAutoLockControls()
  const {_} = useLingui()

  const setAutoLockTime = useCallback(async (value: TimerProps) => {
    try {
      setAutoLockTimeState(value)
      const accountInfo = secure.get<{userID: string}>(ACCOUNT_TYPE)
      if (accountInfo?.userID) {
        secure.set(`${accountInfo.userID}-autoLockTime`, value)
      }
    } catch (e) {
      setAutoLockTimeState({
        label: _(msg`3 Minutes`),
        value: '3min',
        time: 3,
      })
    }
  }, [])

  return {setAutoLockTime}
}
