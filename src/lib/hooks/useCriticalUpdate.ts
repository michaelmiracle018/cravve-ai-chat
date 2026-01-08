/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useRef} from 'react'
import {Alert, AppState, BackHandler} from 'react-native'
import * as ExpoInAppUpdates from 'expo-in-app-updates'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {isAndroid} from '#/platform/detection'
import {useUpdateAppStore} from '#/stores/updateAppStore'

export const useCriticalUpdate = () => {
  const isOutdated = useUpdateAppStore(state => state.isOutdated)
  const appState = useRef(AppState.currentState)
  const {_} = useLingui()

  const triggerUpdateUI = useCallback(async () => {
    if (__DEV__) return

    try {
      await ExpoInAppUpdates.checkForUpdate()

      if (isAndroid) {
        await ExpoInAppUpdates.startUpdate(true)
      } else {
        // iOS Blocking Alert
        Alert.alert(
          _(msg`Update Required`),
          _(msg`A critical update is required to continue using the app.`),
          [
            {
              text: _(msg`Update Now`),
              onPress: () => ExpoInAppUpdates.startUpdate(),
            },
          ],
          {cancelable: false},
        )
      }
    } catch (e) {
      Alert.alert(
        _(msg`Update Failed`),
        _(
          msg`We couldn't open the store automatically. Please open the App Store or Play Store manually to update.`,
        ),
        [
          {
            text: _(msg`Try Again`),
            onPress: () => ExpoInAppUpdates.startUpdate(),
          },
          {
            text: _(msg`Open Store`),
            onPress: () => ExpoInAppUpdates.startUpdate(),
          },
        ],
        {cancelable: false},
      )
    }
  }, [])

  // Effect 1: Watch the Zustand value
  useEffect(() => {
    if (isOutdated) {
      triggerUpdateUI()
    }
  }, [isOutdated, triggerUpdateUI])

  useEffect(() => {
    const subscription = AppState.addEventListener('change', next => {
      if (
        appState.current.match(/inactive|background/) &&
        next === 'active' &&
        isOutdated
      ) {
        triggerUpdateUI()
      }
      appState.current = next
    })

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        return isOutdated
      },
    )

    return () => {
      subscription.remove()
      backHandler.remove()
    }
  }, [isOutdated, triggerUpdateUI])
}
