import {Fragment, useEffect, useRef} from 'react'
import {StyleSheet} from 'react-native'
import {SafeAreaView} from 'react-native-safe-area-context'
import BottomSheet from '@gorhom/bottom-sheet'

import {usePalette} from '#/lib/hooks/usePalette'
import {createCustomBackdrop} from '#/view/com/util/BottomSheetCustomBackdrop'
import {FullWindowOverlay} from '#/components/FullWindowOverlay'
import {useModalControls, useModals} from '#/context/BottomModal'
import * as CustomerSupportModal from './CustomerSupportModal'
import * as SpecificQuoteModal from './quotesModals/SpecificQuoteModal'
import * as AccountBalanceXOFModal from './walletModals/AccountBalanceXOFModal'

const DEFAULT_SNAPPOINTS = ['90%']
const DEFAULT_PAN_DOWN_TO_CLOSE = true
const DEFAULT_DEACTIVATE_BACKDROP = false
const ENABLE_DYNAMIC_SIZING = false
const DEFAULT_BOTTOM_INSET = 15

export function BottomSheetModalsContainer() {
  const {isModalActive, activeModals} = useModals()
  const {closeModal} = useModalControls()
  const bottomSheetRef = useRef<BottomSheet>(null)
  const activeModal = activeModals[activeModals.length - 1]
  const pal = usePalette('default')

  const onBottomSheetChange = async (snapPoint: number) => {
    if (snapPoint === -1) {
      closeModal()
    }
  }

  const onClose = () => {
    bottomSheetRef.current?.close()
    closeModal()
  }

  useEffect(() => {
    if (isModalActive) {
      bottomSheetRef.current?.snapToIndex(0)
    } else {
      bottomSheetRef.current?.close()
    }
  }, [isModalActive, bottomSheetRef, activeModal?.name])

  let snapPoints: (string | number)[] = DEFAULT_SNAPPOINTS
  let enablePanDownToClose: boolean = DEFAULT_PAN_DOWN_TO_CLOSE
  let deactivateBackDrop: boolean = DEFAULT_DEACTIVATE_BACKDROP
  let enableDynamicSizing: boolean = ENABLE_DYNAMIC_SIZING
  let bottomInset: number = DEFAULT_BOTTOM_INSET

  let element
  if (activeModal?.name === 'open-XOF-modal') {
    snapPoints = AccountBalanceXOFModal.snapPoints
    enablePanDownToClose = AccountBalanceXOFModal.enablePanDownToClose
    deactivateBackDrop = AccountBalanceXOFModal.deactivateBackDrop
    bottomInset = AccountBalanceXOFModal.bottomInset
    enableDynamicSizing = AccountBalanceXOFModal.enableDynamicSizing
    element = <AccountBalanceXOFModal.Component {...activeModal} />
  } else if (activeModal?.name === 'single-quote-modal') {
    snapPoints = SpecificQuoteModal.snapPoints
    bottomInset = SpecificQuoteModal.bottomInset
    enableDynamicSizing = SpecificQuoteModal.enableDynamicSizing
    element = <SpecificQuoteModal.Component {...activeModal} />
  } else if (activeModal?.name === 'customer-support-modal') {
    snapPoints = CustomerSupportModal.snapPoints
    enablePanDownToClose = CustomerSupportModal.enablePanDownToClose
    deactivateBackDrop = CustomerSupportModal.deactivateBackDrop
    bottomInset = CustomerSupportModal.bottomInset
    enableDynamicSizing = CustomerSupportModal.enableDynamicSizing
    element = <CustomerSupportModal.Component />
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
        index={isModalActive ? 0 : -1}
        enablePanDownToClose={enablePanDownToClose}
        enableDynamicSizing={enableDynamicSizing}
        bottomInset={bottomInset}
        android_keyboardInputMode="adjustResize"
        keyboardBlurBehavior="restore"
        keyboardBehavior="interactive"
        backdropComponent={
          deactivateBackDrop
            ? createCustomBackdrop()
            : isModalActive
              ? createCustomBackdrop(onClose)
              : undefined
        }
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
