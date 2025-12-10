import {type ReactNode, useEffect} from 'react'
import {Alert, BackHandler} from 'react-native'

import useJailMonkeySecurity from '#/lib/hooks/useJailMonkeySecurity'
import JailMonkeyScreen from '#/screens/JailMonkeyScreen'

interface Props {
  children: ReactNode
}

export default function SecurityWrapper({children}: Props) {
  const isCompromised = useJailMonkeySecurity()

  useEffect(() => {
    // Only enforce the security policy in production builds.
    if (isCompromised && !__DEV__) {
      Alert.alert(
        'Security Alert',
        'Compromised device detected. The app will now exit.',
        [{text: 'OK', onPress: () => BackHandler.exitApp()}],
        {cancelable: false},
      )
    }
  }, [isCompromised])

  if (isCompromised && !__DEV__) {
    return <JailMonkeyScreen />
  }

  // In a development build (`__DEV__`), if the device is compromised,
  // show the security screen as an overlay but allow the rest of the app to render.
  if (isCompromised && !__DEV__) {
    return (
      <>
        <JailMonkeyScreen />
        {children}
      </>
    )
  }

  return <>{children}</>
}
