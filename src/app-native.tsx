// import '#/view/icons'
// ❌ DO NOT IMPORT GLOBAL.CSS HERE — IT SAYS COMMENTED OUT

import {useCallback, useEffect, useState} from 'react'
// import { Text } from 'react-native'
import {GestureHandlerRootView} from 'react-native-gesture-handler'
import {
  KeyboardAvoidingView,
  KeyboardProvider,
} from 'react-native-keyboard-controller'
import {RootSiblingParent} from 'react-native-root-siblings'
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context'
import * as ScreenOrientation from 'expo-screen-orientation'
import * as SplashScreen from 'expo-splash-screen'
import * as SystemUI from 'expo-system-ui'
import {type HeroUINativeConfig, HeroUINativeProvider} from 'heroui-native'
import type React from 'react';

import I18nProvider from '#/locale/i18nProvider'
import {StyleProvider} from '../themes/style-provider'; 
import {AppThemeProvider} from './contexts/app-theme-context'
import {isAndroid, isIOS} from './platform/detection'
import { Shell } from './shell';
import {Splash} from './splash'
import {createStorageWrapper, initSecureStorage} from './utils/secure-storage'

SplashScreen.preventAutoHideAsync()
if (isIOS) {
  SystemUI.setBackgroundColorAsync('black')
}
if (isAndroid) {
  ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP)
}

let secure: ReturnType<typeof createStorageWrapper> | null = null

export function getSecureStorage() {
  if (!secure) throw new Error('Secure storage not initialized yet!')
  return secure
}

function InnerApp() {
  useEffect(() => {
    async function setup() {
      const storage = await initSecureStorage()
      secure = createStorageWrapper(storage)
    }
    setup()
  }, [])

  const contentWrapper = useCallback(
    (children: React.ReactNode) => (
      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior="padding"
        keyboardVerticalOffset={12}
        className="flex-1">
        {children}
      </KeyboardAvoidingView>
    ),
    [],
  )

  const config: HeroUINativeConfig = {
    textProps: {
      maxFontSizeMultiplier: 2,
    },
    toast: {
      contentWrapper,
    },
    devInfo: {
      stylingPrinciples: false,
    },
  }

  return (
    <AppThemeProvider>
      <HeroUINativeProvider config={config} >
          <Shell />

      </HeroUINativeProvider>
    </AppThemeProvider>
  )
}

export default function App() {

  const [isReady, setReady] = useState(false)

  useEffect(() => {
    // 🕐 Holds the custom screen layout open for 2000 milliseconds (2 seconds)
    const timer = setTimeout(() => {
      setReady(true)
    }, 2000)

    // Clear runtime timer instance if component unmounts early
    return () => clearTimeout(timer)
  }, [])

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <GestureHandlerRootView className="flex-1 ">
        <KeyboardProvider>
          <I18nProvider>
            <Splash isReady={isReady}>
              <RootSiblingParent>
                <StyleProvider>
                  <InnerApp />
                </StyleProvider>
              </RootSiblingParent>
            </Splash>
          </I18nProvider>
        </KeyboardProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  )
}