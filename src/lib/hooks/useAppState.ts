import {useEffect, useState} from 'react'
import {AppState, type AppStateStatus} from 'react-native'

export interface AppStateHookSettings {
  onChange?: (status: AppStateStatus) => void
  onForeground?: () => void
  onBackground?: () => void
}

export interface AppStateHookResult {
  appState: AppStateStatus
}

export default function useAppState(
  settings?: AppStateHookSettings,
): AppStateHookResult {
  const {onChange, onForeground, onBackground} = settings || {}
  const [appState, setAppState] = useState<AppStateStatus>(
    AppState.currentState,
  )

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active' && appState !== 'active') {
        if (isValidFunction(onForeground)) onForeground()
      } else if (
        appState === 'active' &&
        nextAppState.match(/inactive|background/)
      ) {
        if (isValidFunction(onBackground)) onBackground()
      }

      setAppState(nextAppState)
      if (isValidFunction(onChange)) onChange(nextAppState)
    }

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    )

    return () => subscription.remove()
  }, [onChange, onForeground, onBackground, appState])

  function isValidFunction(func: unknown): func is (...args: any[]) => void {
    return typeof func === 'function'
  }

  return {appState}
}
