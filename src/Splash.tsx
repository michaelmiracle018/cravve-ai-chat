 
import { useEffect } from 'react'
import { Text,View } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import type React from 'react';

SplashScreen.preventAutoHideAsync()

export function Splash({
  children,
  isReady,
}: {
  children: React.ReactNode
  isReady: boolean
}) {
  
  useEffect(() => {
    async function hideNativeSplash() {
      if (isReady) {
        // Hide the native iOS/Android splash screen asset immediately
        await SplashScreen.hideAsync()
      }
    }
    hideNativeSplash()
  }, [isReady])

  // If the app isn't ready yet, show the custom text loading fallback screen
  if (!isReady) {
    return (
      <View className="flex-1 bg-white justify-center items-center">
        <Text className="text-3xl text-center text-black font-bold">
          SendAfrika
        </Text>
      </View>
    )
  }

  // Once ready, drop the splash entirely and just show the app tree
  return <View className="flex-1 bg-white">{children}</View>
}