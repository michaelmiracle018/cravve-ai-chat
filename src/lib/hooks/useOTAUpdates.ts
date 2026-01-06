import React from 'react'
import {Alert, AppState, type AppStateStatus} from 'react-native'
import {nativeBuildVersion} from 'expo-application'
import * as Updates from 'expo-updates'

import {isIOS} from '#/platform/detection'

// const MINIMUM_MINIMIZE_TIME = 15 * 60e3
const MINIMUM_MINIMIZE_TIME = 20 * 1000

const DEV_MODE = process.env.EXPO_PUBLIC_ENV === 'development'

export function useOTAUpdates() {
  const {isUpdatePending} = Updates.useUpdates()
  const lastMinimize = React.useRef(0)
  const isChecking = React.useRef(false)

  // Combined logic for both silent and manual checks
  const runUpdateCheck = React.useCallback(async (isManual = false) => {
    if (isChecking.current || !Updates.isEnabled || DEV_MODE) return

    isChecking.current = true
    try {
      await Updates.setExtraParamAsync(
        isIOS ? 'ios-build-number' : 'android-build-number',
        String(nativeBuildVersion),
      )

      const result = await Updates.checkForUpdateAsync()

      if (result.isAvailable) {
        await Updates.fetchUpdateAsync()

        // If triggered by a button, ask user to restart immediately
        if (isManual) {
          Alert.alert(
            'Update Ready',
            'A new version is available. Restart now?',
            [
              {text: 'Later', style: 'cancel'},
              {text: 'Restart', onPress: () => Updates.reloadAsync()},
            ],
          )
        }
      } else if (isManual) {
        Alert.alert('Up to Date', 'You are already running the latest version.')
      }
    } catch (e) {
      if (isManual)
        Alert.alert('Update Error', 'Could not reach the update server.')
      console.log('OTA Check failed:', e)
    } finally {
      isChecking.current = false
    }
  }, [])

  // 1. Initial silent check
  React.useEffect(() => {
    const timer = setTimeout(() => runUpdateCheck(false), 5000)
    return () => clearTimeout(timer)
  }, [runUpdateCheck])

  // 2. Graceful background reload logic
  React.useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextState: AppStateStatus) => {
        if (nextState === 'active') {
          const timeSpentBackgrounded = Date.now() - lastMinimize.current
          const isGracePeriodOver =
            timeSpentBackgrounded > MINIMUM_MINIMIZE_TIME

          if (isUpdatePending && isGracePeriodOver) {
            await Updates.reloadAsync()
          } else if (isGracePeriodOver) {
            runUpdateCheck(false)
          }
        } else if (nextState.match(/inactive|background/)) {
          lastMinimize.current = Date.now()
        }
      },
    )
    return () => subscription.remove()
  }, [isUpdatePending, runUpdateCheck])

  // Return the manual trigger so your button can use it
  return {triggerManualUpdate: () => runUpdateCheck(true)}
}
