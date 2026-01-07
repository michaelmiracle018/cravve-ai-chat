import '#/view/icons'

import React, {useEffect, useState} from 'react'
import {GestureHandlerRootView} from 'react-native-gesture-handler'
import {RootSiblingParent} from 'react-native-root-siblings'
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context'
// import {enableFreeze} from 'react-native-screens'
import * as ScreenOrientation from 'expo-screen-orientation'
import * as SplashScreen from 'expo-splash-screen'
import * as SystemUI from 'expo-system-ui'
import {useLingui} from '@lingui/react'

import {KeyboardControllerProvider} from '#/lib/hooks/useEnableKeyboardController'
import {Provider as HideBottomBarBorderProvider} from '#/lib/hooks/useHideBottomBarBorder'
import {QueryProvider} from '#/lib/react-query'
import {s} from '#/lib/styles'
import {ThemeProvider} from '#/lib/ThemeContext'
import I18nProvider from '#/locale/i18nProvider'
import {isAndroid, isIOS} from '#/platform/detection'
import {Provider as A11yProvider} from '#/state/a11y'
import {Provider as DialogStateProvider} from '#/state/dialogs'
import {GlobalGestureEventsProvider} from '#/state/global-gesture-events'
import {Provider as InvitesStateProvider} from '#/state/invites'
import {init as initPersistedState} from '#/state/persisted'
import {Provider as PrefsStateProvider} from '#/state/preferences'
import {Provider as ShellStateProvider} from '#/state/shell'
import {Provider as StarterPackProvider} from '#/state/shell/starter-pack'
import {Shell} from '#/view/shell'
import {Provider as MarketStateProvider} from '#/screens/Market/context/marketContext/index'
import {Provider as OrderHistoryContext} from '#/screens/Orders/context/orderHistoryContext/index'
import {Provider as AutoLockProvider} from '#/screens/Profile/context/autoLock/index'
import {Provider as ProfileStateProvider} from '#/screens/Profile/context/profileContext/index'
import {Provider as QuoteStateProvider} from '#/screens/Quotes/context/quoteTabContext/index'
import {Provider as TransactionsHistory} from '#/screens/Wallet/context/transactionHistoryContext/index'
import {ThemeProvider as Alf} from '#/alf'
import {useColorModeTheme} from '#/alf/util/useColorModeTheme'
import {Provider as PolicyUpdateOverlayProvider} from '#/components/PolicyUpdateOverlay'
import {Provider as PortalProvider} from '#/components/Portal'
import {ToastOutlet} from '#/components/Toast'
import {BottomSheetProvider} from '../modules/bottom-sheet'
import {ACCOUNT_TYPE, SECRET_RESET_KEY} from './api/common/secretKeys'
import {Provider as AuthStateProvider} from './context/AuthProvider'
import {Provider as ModalStateProvider} from './context/BottomModal'
import {Provider as DetachModalStateProvider} from './context/DetachModal'
import {useOTAUpdates} from './lib/hooks/useOTAUpdates'
import {Splash} from './Splash'
import {createStorageWrapper, initSecureStorage} from './utils/secureStorage'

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
  const [ready, setReady] = useState(false)
  const [useId, setUserId] = useState('')

  const theme = useColorModeTheme()
  const {_} = useLingui()

  // 1. Call the hook here!
  // This starts the AppState listeners and the 5-second initial check
  useOTAUpdates()

  useEffect(() => {
    async function setup() {
      const storage = await initSecureStorage()
      secure = createStorageWrapper(storage)
      const data = secure.get<{userID: string | any}>(ACCOUNT_TYPE)
      setUserId(data?.userID)
      setReady(true)
    }
    setup()
  }, [])

  return (
    <Alf theme={theme}>
      <ThemeProvider theme={theme}>
        <Splash isReady={ready}>
          <AuthStateProvider>
            <AutoLockProvider>
              <RootSiblingParent>
                <React.Fragment
                  // Resets the entire tree below when it changes:
                  key={useId ? useId : SECRET_RESET_KEY}>
                  <ProfileStateProvider>
                    <QueryProvider
                      currentDid={useId ? useId : SECRET_RESET_KEY}>
                      <PolicyUpdateOverlayProvider>
                        <HideBottomBarBorderProvider>
                          <GestureHandlerRootView style={s.h100pct}>
                            <GlobalGestureEventsProvider>
                              <Shell />
                              <ToastOutlet />
                            </GlobalGestureEventsProvider>
                          </GestureHandlerRootView>
                        </HideBottomBarBorderProvider>
                      </PolicyUpdateOverlayProvider>
                    </QueryProvider>
                  </ProfileStateProvider>
                </React.Fragment>
              </RootSiblingParent>
            </AutoLockProvider>
          </AuthStateProvider>
        </Splash>
      </ThemeProvider>
    </Alf>
  )
}

function App() {
  const [isReady, setReady] = useState(false)

  React.useEffect(() => {
    Promise.all([initPersistedState()]).then(() => setReady(true))
  }, [])

  if (!isReady) {
    return null
  }

  /*
   * NOTE: only nothing here can depend on other data or session state, since
   * that is set up in the InnerApp component above.
   */
  return (
    <A11yProvider>
      <KeyboardControllerProvider>
        <PrefsStateProvider>
          <I18nProvider>
            <ShellStateProvider>
              <InvitesStateProvider>
                <DetachModalStateProvider>
                  <ModalStateProvider>
                    <DialogStateProvider>
                      <PortalProvider>
                        <BottomSheetProvider>
                          <MarketStateProvider>
                            <QuoteStateProvider>
                              <TransactionsHistory>
                                <OrderHistoryContext>
                                  <StarterPackProvider>
                                    <SafeAreaProvider
                                      initialMetrics={initialWindowMetrics}>
                                      <InnerApp />
                                    </SafeAreaProvider>
                                  </StarterPackProvider>
                                </OrderHistoryContext>
                              </TransactionsHistory>
                            </QuoteStateProvider>
                          </MarketStateProvider>
                        </BottomSheetProvider>
                      </PortalProvider>
                    </DialogStateProvider>
                  </ModalStateProvider>
                </DetachModalStateProvider>
              </InvitesStateProvider>
            </ShellStateProvider>
          </I18nProvider>
        </PrefsStateProvider>
      </KeyboardControllerProvider>
    </A11yProvider>
  )
}

export default App
