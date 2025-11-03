import {useCallback} from 'react'

import {useDialogStateControlContext} from '#/state/dialogs'
import {magicModal} from '#/components/magicModal'
import {useModalControls} from '#/context/BottomModal'
import {useDetachModalControls} from '#/context/DetachModal'
import {useSetDrawerOpen} from './shell/drawer-open'

/**
 * returns true if something was closed
 * (used by the android hardware back btn)
 */
export function useCloseAnyActiveElement() {
  const {closeAllDialogs} = useDialogStateControlContext()
  const setDrawerOpen = useSetDrawerOpen()
  const {closeAllModals} = useModalControls()
  const {closeAllDetachModals} = useDetachModalControls()
  return useCallback(() => {
    if (closeAllDialogs()) {
      return true
    }
    if (closeAllDetachModals()) {
      return true
    }
    if (closeAllModals()) {
      return true
    }

    setDrawerOpen(false)
    return false
  }, [setDrawerOpen, closeAllDialogs, closeAllDetachModals, closeAllModals])
}

/**
 * used to clear out any modals, eg for a navigation
 */
export function useCloseAllActiveElements() {
  const {closeAllDialogs: closeAlfDialogs} = useDialogStateControlContext()
  const {closeAllModals} = useModalControls()
  const {closeAllDetachModals} = useDetachModalControls()
  const setDrawerOpen = useSetDrawerOpen()
  return useCallback(() => {
    closeAlfDialogs()
    closeAllDetachModals()
    closeAllModals()
    setDrawerOpen(false)
    magicModal.hideAll()
  }, [closeAlfDialogs, setDrawerOpen, closeAllDetachModals, closeAllModals])
}
