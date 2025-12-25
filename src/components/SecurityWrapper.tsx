import {type ReactNode, useEffect, useState} from 'react'
import {Alert, BackHandler, View} from 'react-native'

import useJailMonkeySecurity from '#/lib/hooks/useJailMonkeySecurity'
import JailMonkeyScreen from '#/screens/JailMonkeyScreen'
import {useTheme} from '#/alf'
import {Loader} from './Loader'

interface Props {
  children: ReactNode
}

export default function SecurityWrapper({children}: Props) {
  const [checkCompleted, setCheckCompleted] = useState(false)
  const isCompromised = useJailMonkeySecurity()
  const t = useTheme()

  useEffect(() => {
    // Mark check as completed once we know compromised status
    setCheckCompleted(true)

    // Only enforce the security policy in production builds
    if (isCompromised && !__DEV__) {
      Alert.alert(
        'Security Alert',
        'Compromised device detected. The app will now exit.',
        [{text: 'OK', onPress: () => BackHandler.exitApp()}],
        {cancelable: false},
      )
    }
  }, [isCompromised])

  // Wait until the security check completes
  if (!checkCompleted) {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Loader size="2xl" style={[{color: t.palette.primary_200}]} />
      </View>
    )
  }

  // Show jailmonkey screen if device is compromised
  if (!isCompromised) {
    return <JailMonkeyScreen />
  }

  return <>{children}</>
}
