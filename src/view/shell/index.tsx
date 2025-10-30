import {useEffect} from 'react'
import {BackHandler, View} from 'react-native'
import {SystemBars} from 'react-native-edge-to-edge'
import {useSafeAreaInsets} from 'react-native-safe-area-context'

// import {useNavigation} from '@react-navigation/native'
// import {useDedupe} from '#/lib/hooks/useDedupe'
import {isAndroid, isIOS} from '#/platform/detection'
import {useDialogFullyExpandedCountContext} from '#/state/dialogs'
import {useCloseAnyActiveElement} from '#/state/util'
import {ErrorBoundary} from '#/view/com/util/ErrorBoundary'
import {atoms as a, useTheme} from '#/alf'
import {setSystemUITheme} from '#/alf/util/systemUI'
import {MagicModalPortal} from '#/components/magicModal'
import {
  Outlet as PolicyUpdateOverlayPortalOutlet,
  usePolicyUpdateContext,
} from '#/components/PolicyUpdateOverlay'
import {Outlet as PortalOutlet} from '#/components/Portal'
import {BottomSheetDetachModalsContainer} from '#/bottomSheetModals/DetachModal'
import {BottomSheetModalsContainer} from '#/bottomSheetModals/Modal'
import {BottomSheetOutlet} from '../../../modules/bottom-sheet'
import AllNavigation from './AllNavigation'
import Navigation from './Navigation'

function ShellInner() {
  const insets = useSafeAreaInsets()
  const {state: policyUpdateState} = usePolicyUpdateContext()
  const closeAnyActiveElement = useCloseAnyActiveElement()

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

  return (
    <>
      <View style={[a.h_full]}>
        <ErrorBoundary
          style={{
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
          }}
        />
        <Navigation />
      </View>

      {/* Until policy update has been completed by the user, don't render anything that is portaled */}
      {policyUpdateState.completed && (
        <>
          <PortalOutlet />
          <BottomSheetOutlet />
        </>
      )}

      <PolicyUpdateOverlayPortalOutlet />
    </>
  )
}

export function Shell() {
  const t = useTheme()
  const fullyExpandedCount = useDialogFullyExpandedCountContext()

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
        <BottomSheetDetachModalsContainer />
        <BottomSheetModalsContainer />
        <MagicModalPortal />
      </AllNavigation>
    </View>
  )
}
