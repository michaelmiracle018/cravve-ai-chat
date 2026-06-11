// import '#/view/icons'
// ❌ DO NOT IMPORT GLOBAL.CSS HERE — IT SAYS COMMENTED OUT

import React, {useCallback, useEffect, useState} from 'react'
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

import I18nProvider from '#/locale/i18nProvider'
import {StyleProvider} from '../themes/style-provider'; // 👈 1. Import your new style boundary file here
import {AppThemeProvider} from './contexts/app-theme-context'
import {isAndroid, isIOS} from './platform/detection'
import { Shell } from './shell';
import {Splash} from './Splash'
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
      <HeroUINativeProvider config={config}>
        <React.Fragment key={'lllll'}>
          <Shell />
        </React.Fragment>
      </HeroUINativeProvider>
    </AppThemeProvider>
  )
}

function App() {
  console.log("Hello");

  const [isReady, setReady] = useState(true)

  React.useEffect(() => {
    setReady(true)
  }, [])

  if (!isReady) {
    return null
  }

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <GestureHandlerRootView style={[{flex: 1, height: '100%', backgroundColor: 'white'}]}>
        <KeyboardProvider>
          <I18nProvider>
            <Splash isReady={true}>
              <RootSiblingParent>
                {/* 👈 2. Wrap your InnerApp tree directly inside the StyleProvider wrapper */}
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

export default App