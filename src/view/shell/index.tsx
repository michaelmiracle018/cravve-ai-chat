import {useCallback, useEffect, useState} from 'react'
import {BackHandler, View} from 'react-native'
import {SystemBars} from 'react-native-edge-to-edge'
import {Gesture} from 'react-native-gesture-handler'
import {useSafeAreaInsets} from 'react-native-safe-area-context'
import {useNavigation, useNavigationState} from '@react-navigation/native'

import {useDedupe} from '#/lib/hooks/useDedupe'
import {useIntentHandler} from '#/lib/hooks/useIntentHandler'
import {useNotificationsHandler} from '#/lib/hooks/useNotificationHandler'
import {useNotificationsRegistration} from '#/lib/notifications/notifications'
import {isStateAtTabRoot} from '#/lib/routes/helpers'
import {isAndroid, isIOS} from '#/platform/detection'
import {useDialogFullyExpandedCountContext} from '#/state/dialogs'
import {useGeolocation} from '#/state/geolocation'
import {useCloseAnyActiveElement} from '#/state/util'
import {ModalsContainer} from '#/view/com/modals/Modal'
import {ErrorBoundary} from '#/view/com/util/ErrorBoundary'
import {atoms as a, useTheme} from '#/alf'
import {setSystemUITheme} from '#/alf/util/systemUI'
import {Outlet as PolicyUpdateOverlayPortalOutlet} from '#/components/PolicyUpdateOverlay'
import {Outlet as PortalOutlet} from '#/components/Portal'
// import {RoutesContainer, TabsNavigator} from '#/Navigation'
import {BottomSheetOutlet} from '../../../modules/bottom-sheet'
import {updateActiveViewAsync} from '../../../modules/expo-bluesky-swiss-army/src/VisibilityView'
import Navigation from '#/Navigation'
import AllNavigation from './AllNavigation'

function ShellInner() {
  const insets = useSafeAreaInsets()
  // const {state: policyUpdateState} = usePolicyUpdateContext()
  // const canGoBack = useNavigationState(state => !isStateAtTabRoot(state))
  const closeAnyActiveElement = useCloseAnyActiveElement()

  // useNotificationsRegistration()
  // useNotificationsHandler()

  useEffect(() => {
    if (isAndroid) {
      const listener = BackHandler.addEventListener('hardwareBackPress', () => {
        return closeAnyActiveElement()
      })

      return () => {
        listener.remove()
      }
    }
  }, [closeAnyActiveElement])

  // HACK
  // expo-video doesn't like it when you try and move a `player` to another `VideoView`. Instead, we need to actually
  // unregister that player to let the new screen register it. This is only a problem on Android, so we only need to
  // apply it there.
  // The `state` event should only fire whenever we push or pop to a screen, and should not fire consecutively quickly.
  // To be certain though, we will also dedupe these calls.
  const navigation = useNavigation()
  const dedupe = useDedupe(1000)
  useEffect(() => {
    if (!isAndroid) return
    const onFocusOrBlur = () => {
      setTimeout(() => {
        dedupe(updateActiveViewAsync)
      }, 500)
    }
    navigation.addListener('state', onFocusOrBlur)
    return () => {
      navigation.removeListener('state', onFocusOrBlur)
    }
  }, [dedupe, navigation])

  return (
    <>
      <View style={[a.h_full]}>
        <ErrorBoundary
          style={{
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
          }}></ErrorBoundary>
        <Navigation />
      </View>

      {/* <Composer winHeight={winDim.height} /> */}
      <ModalsContainer />
      {/* <MutedWordsDialog /> */}
      {/* <SigninDialog /> */}
      {/* <EmailDialog /> */}
      {/* <AgeAssuranceRedirectDialog /> */}
      {/* <InAppBrowserConsentDialog /> */}
      {/* <LinkWarningDialog /> */}
      {/* <Lightbox /> */}

      {/* Until policy update has been completed by the user, don't render anything that is portaled */}

      <>
        <PortalOutlet />
        <BottomSheetOutlet />
      </>

      <PolicyUpdateOverlayPortalOutlet />
    </>
  )
}

export function Shell() {
  const t = useTheme()
  const {geolocation} = useGeolocation()
  const fullyExpandedCount = useDialogFullyExpandedCountContext()

  useIntentHandler()

  useEffect(() => {
    setSystemUITheme('theme', t)
  }, [t])

  return (
    <View testID="mobileShellView" style={[a.h_full, t.atoms.bg]}>
      <SystemBars
        style={{
          statusBar:
            t.name !== 'light' || (isIOS && fullyExpandedCount > 0)
              ? 'light'
              : 'dark',
          navigationBar: t.name !== 'light' ? 'light' : 'dark',
        }}
      />
      <AllNavigation>
        <ShellInner />
      </AllNavigation>
    </View>
  )
}
