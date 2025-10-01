// useHaptics.ts
import {useCallback} from 'react'
// Regular import for runtime values like enums.
import * as Haptics from 'expo-haptics'
export type {ImpactFeedbackStyle, NotificationFeedbackType} from 'expo-haptics'

export const useHaptics = () => {
  const notification = useCallback((type: Haptics.NotificationFeedbackType) => {
    Haptics.notificationAsync(type)
  }, [])

  const impact = useCallback((style: Haptics.ImpactFeedbackStyle) => {
    Haptics.impactAsync(style)
  }, [])

  const selection = useCallback(() => {
    Haptics.selectionAsync()
  }, [])

  return {
    notification,
    impact,
    selection,
  }
}
