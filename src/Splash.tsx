/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useState} from 'react'
import {View} from 'react-native'
import Animated, {FadeOut} from 'react-native-reanimated'
import * as SplashScreen from 'expo-splash-screen'
SplashScreen.preventAutoHideAsync()

export function Splash({
  children,
  isReady,
}: {
  children: React.ReactNode
  isReady: boolean
}) {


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

  return (
    <View>
      {isReady && isAppReady && children}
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
              {
                fontSize: 30,
                textAlign: 'center',
                color: 'black',
              },
            ]}>
            SendAfrika
          </Animated.Text>
        </Animated.View>
      )}
    </View>
  )
}
