/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useState} from 'react'
import {View} from 'react-native'
import Animated, {
  BounceOutDown,
  FadeOut,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated'
import * as SplashScreen from 'expo-splash-screen'

import {atoms as a, useTheme} from '#/alf'
SplashScreen.preventAutoHideAsync()

export function Splash({
  children,
  isReady,
}: {
  children: React.ReactNode
  isReady: boolean
}) {
  const t = useTheme()

  const isAnimationCompleteForQui = useSharedValue(false)
  const isAllAnimationComplete = useSharedValue(false)
  const [isAppReady, setAppReady] = useState(false)
  const backgroundColor = 'white'
  const offset = useSharedValue(0)
  const opacityK = useSharedValue(0)
  const offsetK = useSharedValue(0)
  const backgroundColorOffset = useSharedValue('#000')

  const onImageLoaded = useCallback(async () => {
    if (isReady) {
      await SplashScreen.hideAsync()
      setTimeout(() => {
        setAppReady(true)
      }, 500)
    }
  }, [isReady])

  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: withDelay(
            1000,
            withTiming(
              offset.value,

              {
                duration: 400,
              },
              () => {
                isAnimationCompleteForQui.value = true
              },
            ),
          ),
        },
      ],
    }
  })
  const animatedStylesK = useAnimatedStyle(() => {
    return {
      opacity: withTiming(opacityK.value),
      transform: [
        {
          translateX: withTiming(
            offsetK.value,

            {},
            () => {
              isAllAnimationComplete.value = true
            },
          ),
        },
      ],
    }
  })
  const animateBackgroundEntryStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: withTiming(backgroundColorOffset.value, {
        duration: 2000,
      }),
    }
  })

  useEffect(() => {
    offset.value = -40
    backgroundColorOffset.value = backgroundColor
  }, [backgroundColor])

  function callback() {
    'worklet'
    runOnJS(onImageLoaded)()
  }

  useAnimatedReaction(
    () => {
      return isAnimationCompleteForQui.value
    },
    result => {
      if (result) {
        opacityK.value = 1
        offsetK.value = -40
      }
    },
  )
  useAnimatedReaction(
    () => {
      return isAllAnimationComplete.value
    },
    result => {
      if (result) {
        callback()
      }
    },
  )

  return (
    <View style={[a.flex_1, t.atoms.bg]}>
      {(isReady || isAppReady) && children}
      {(!isReady || !isAppReady) && (
        <Animated.View
          exiting={FadeOut.duration(800)}
          pointerEvents="none"
          style={[
            {
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor,
            },
            animateBackgroundEntryStyle,
          ]}>
          <Animated.View
            exiting={BounceOutDown.duration(800)}
            style={{
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              justifyContent: 'center',

              alignItems: 'center',
              width: '100%',
              aspectRatio: 1278 / 2278,
              flexDirection: 'row',
            }}>
            <Animated.Text
              style={[
                a.font_bold,
                {
                  fontSize: 30,
                  paddingLeft: 60,
                  textAlign: 'center',
                  color: t.palette.primary_600,
                },
                animatedStyles,
              ]}>
              Send
            </Animated.Text>
            <Animated.Text
              style={[
                a.font_bold,
                {
                  fontSize: 40,
                  color: t.palette.primary_600,
                  textAlign: 'center',
                },
                animatedStylesK,
              ]}>
              Afrika
            </Animated.Text>
          </Animated.View>
          <Animated.View
            style={{
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'absolute',
              bottom: 0,
              marginBottom: 20,
            }}
          />
        </Animated.View>
      )}
    </View>
  )
}
