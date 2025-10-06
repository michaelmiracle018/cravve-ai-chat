import {useEffect} from 'react'
import {BackHandler} from 'react-native'

/**
 * usePreventBack - A custom hook to disable the Android hardware back button
 * @param preventBack - Whether to prevent the back action
 */
export const usePreventBack = (preventBack: boolean): void => {
  useEffect(() => {
    if (!preventBack) return

    const handleBackPress = (): boolean => true // returning true prevents the default behavior

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress,
    )

    return () => subscription.remove()
  }, [preventBack])
}
