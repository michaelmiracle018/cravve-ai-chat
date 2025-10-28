/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useState} from 'react'
import {View} from 'react-native'
import Animated, {FadeOut} from 'react-native-reanimated'
import * as SplashScreen from 'expo-splash-screen'

import {atoms as a, useTheme} from '#/alf'
import SecurityWrapper from './components/SecurityWrapper'
SplashScreen.preventAutoHideAsync()

export function Splash({
  children,
  isReady,
}: {
  children: React.ReactNode
  isReady: boolean
}) {
  const t = useTheme()

  const [isAppReady, setAppReady] = useState(false)

  const onImageLoaded = useCallback(async () => {
    if (isReady) {
      await SplashScreen.hideAsync()
      setTimeout(() => {
        setAppReady(true)
      }, 10)
    }
  }, [isReady])

  useEffect(() => {
    onImageLoaded()
  }, [isAppReady, isReady])
  console.log('hellooUUU', isAppReady)

  return (
    <View style={[a.flex_1, t.atoms.bg]}>
      {isReady && isAppReady && <SecurityWrapper>{children}</SecurityWrapper>}
      {!isReady && !isAppReady && (
        <Animated.View
          exiting={FadeOut.duration(800)}
          pointerEvents="none"
          style={[
            {
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}>
          <Animated.Text
            style={[
              a.font_bold,
              {
                fontSize: 30,
                textAlign: 'center',
                color: t.palette.primary_600,
              },
            ]}>
            SendAfrika
          </Animated.Text>
        </Animated.View>
      )}
    </View>
  )
}
