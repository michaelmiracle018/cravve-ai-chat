import {Fragment, useEffect, useRef} from 'react'
import {StyleSheet} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import BottomSheet from '@gorhom/bottom-sheet'

import {usePalette} from '#/lib/hooks/usePalette'
import {createCustomBackdrop} from '#/view/com/util/BottomSheetCustomBackdrop'
import {FullWindowOverlay} from '#/components/FullWindowOverlay'
import {useDetachModalControls, useDetachModals} from '#/context/DetachModal'
import * as CreateBeneficiaryAccountModal from './beneficiaryModal/CreateBeneficiaryAccountModal'
import * as DeletePaymentAccountModal from './beneficiaryModal/DeletePaymentAccountModal'
import * as ClearCacheModal from './profileModals/ClearCacheModal'
import * as LinkModal from './profileModals/LinkModal'
import * as LogoutModal from './profileModals/LogoutModal'
import * as DeleteSingleQuoteModal from './quotesModals/DeleteSpecificQuoteModal'

const DEFAULT_SNAPPOINTS = ['90%']
const DEFAULT_PAN_DOWN_TO_CLOSE = true
const DEFAULT_DEACTIVATE_BACKDROP = false
const DEFAULT_DETACH = true
const DEFAULT_BOTTOM_INSET = 15
const DEFAULT_MARGIN_HORIZONTAL = 15
const ENABLE_DYNAMIC_SIZING = false

export function BottomSheetDetachModalsContainer() {
  const {isModalActive, activeModals} = useDetachModals()
  const {closeDetachModal} = useDetachModalControls()
  const bottomSheetRef = useRef<BottomSheet>(null)
  const activeModal = activeModals[activeModals.length - 1]
  const pal = usePalette('default')

  const onBottomSheetChange = async (snapPoint: number) => {
    if (snapPoint === -1) {
      closeDetachModal()
    }
  }

  const onClose = () => {
    bottomSheetRef.current?.close()
    closeDetachModal()
  }

  useEffect(() => {
    if (isModalActive) {
      bottomSheetRef.current?.snapToIndex(0)
    } else {
      bottomSheetRef.current?.close()
    }
  }, [isModalActive, bottomSheetRef, activeModal?.name])

  let detach: boolean = DEFAULT_DETACH
  let snapPoints: (string | number)[] = DEFAULT_SNAPPOINTS
  let enablePanDownToClose: boolean = DEFAULT_PAN_DOWN_TO_CLOSE
  let deactivateBackDrop: boolean = DEFAULT_DEACTIVATE_BACKDROP
  let bottomInset: number = DEFAULT_BOTTOM_INSET
  let marginHorizontal: number = DEFAULT_MARGIN_HORIZONTAL
  let enableDynamicSizing: boolean = ENABLE_DYNAMIC_SIZING

  let element
  if (activeModal?.name === 'clear-cache-modal') {
    snapPoints = ClearCacheModal.snapPoints
    enablePanDownToClose = ClearCacheModal.enablePanDownToClose
    deactivateBackDrop = ClearCacheModal.deactivateBackDrop
    detach = ClearCacheModal.detach
    bottomInset = ClearCacheModal.bottomInset
    marginHorizontal = ClearCacheModal.marginHorizontal
    enableDynamicSizing = ClearCacheModal.enableDynamicSizing
    element = <ClearCacheModal.Component />
  } else if (activeModal?.name === 'logout-modal') {
    snapPoints = LogoutModal.snapPoints
    enablePanDownToClose = LogoutModal.enablePanDownToClose
    deactivateBackDrop = LogoutModal.deactivateBackDrop
    detach = LogoutModal.detach
    bottomInset = LogoutModal.bottomInset
    marginHorizontal = LogoutModal.marginHorizontal
    enableDynamicSizing = LogoutModal.enableDynamicSizing
    element = <LogoutModal.Component />
  } else if (activeModal?.name === 'share-link-modal') {
    snapPoints = LinkModal.snapPoints
    enablePanDownToClose = LinkModal.enablePanDownToClose
    deactivateBackDrop = LinkModal.deactivateBackDrop
    detach = LinkModal.detach
    bottomInset = LinkModal.bottomInset
    marginHorizontal = LinkModal.marginHorizontal
    enableDynamicSizing = LinkModal.enableDynamicSizing
    element = <LinkModal.Component {...activeModal} />
  } else if (activeModal?.name === 'delete-single-quote-modal') {
    snapPoints = DeleteSingleQuoteModal.snapPoints
    enablePanDownToClose = DeleteSingleQuoteModal.enablePanDownToClose
    deactivateBackDrop = DeleteSingleQuoteModal.deactivateBackDrop
    detach = DeleteSingleQuoteModal.detach
    bottomInset = DeleteSingleQuoteModal.bottomInset
    marginHorizontal = DeleteSingleQuoteModal.marginHorizontal
    enableDynamicSizing = DeleteSingleQuoteModal.enableDynamicSizing
    element = <DeleteSingleQuoteModal.Component {...activeModal} />
  } else if (activeModal?.name === 'delete-payment-account-modal') {
    snapPoints = DeletePaymentAccountModal.snapPoints
    enablePanDownToClose = DeletePaymentAccountModal.enablePanDownToClose
    deactivateBackDrop = DeletePaymentAccountModal.deactivateBackDrop
    detach = DeletePaymentAccountModal.detach
    bottomInset = DeletePaymentAccountModal.bottomInset
    marginHorizontal = DeletePaymentAccountModal.marginHorizontal
    enableDynamicSizing = DeletePaymentAccountModal.enableDynamicSizing
    element = <DeletePaymentAccountModal.Component {...activeModal} />
  } else if (activeModal?.name === 'create-account-payment-modal') {
    snapPoints = CreateBeneficiaryAccountModal.snapPoints
    enablePanDownToClose = CreateBeneficiaryAccountModal.enablePanDownToClose
    deactivateBackDrop = CreateBeneficiaryAccountModal.deactivateBackDrop
    detach = CreateBeneficiaryAccountModal.detach
    bottomInset = CreateBeneficiaryAccountModal.bottomInset
    marginHorizontal = CreateBeneficiaryAccountModal.marginHorizontal
    enableDynamicSizing = CreateBeneficiaryAccountModal.enableDynamicSizing
    element = <CreateBeneficiaryAccountModal.Component {...activeModal} />
  } else {
    return null
  }

  if (snapPoints[0] === 'fullscreen') {
    return (
      <SafeAreaView style={[styles.fullscreenContainer, pal.view]}>
        {element}
      </SafeAreaView>
    )
  }

  const Container = activeModal ? FullWindowOverlay : Fragment

  return (
    <Container>
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        // handleHeight={HANDLE_HEIGHT}
        index={isModalActive ? 0 : -1}
        enablePanDownToClose={enablePanDownToClose}
        android_keyboardInputMode="adjustResize"
        keyboardBlurBehavior="restore"
        enableDynamicSizing={enableDynamicSizing}
        backdropComponent={
          deactivateBackDrop
            ? createCustomBackdrop()
            : isModalActive
              ? createCustomBackdrop(onClose)
              : undefined
        }
        detached={detach}
        bottomInset={bottomInset}
        style={{marginHorizontal: marginHorizontal}}
        handleIndicatorStyle={{backgroundColor: pal.text.color}}
        handleStyle={[styles.handle, pal.view]}
        backgroundStyle={pal.view}
        onChange={onBottomSheetChange}>
        {element}
      </BottomSheet>
    </Container>
  )
}

const styles = StyleSheet.create({
  handle: {
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  fullscreenContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
})
