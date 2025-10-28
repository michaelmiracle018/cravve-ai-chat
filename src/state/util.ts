import {useCallback} from 'react'

import {useDialogStateControlContext} from '#/state/dialogs'
import {magicModal} from '#/components/magicModal'
import {useSetDrawerOpen} from './shell/drawer-open'

/**
 * returns true if something was closed
 * (used by the android hardware back btn)
 */
export function useCloseAnyActiveElement() {
  const {closeAllDialogs} = useDialogStateControlContext()
  const setDrawerOpen = useSetDrawerOpen()
  return useCallback(() => {
    if (closeAllDialogs()) {
      return true
    }

    setDrawerOpen(false)
    return false
  }, [setDrawerOpen, closeAllDialogs])
}

/**
 * used to clear out any modals, eg for a navigation
 */
export function useCloseAllActiveElements() {
  const {closeAllDialogs: closeAlfDialogs} = useDialogStateControlContext()
  const setDrawerOpen = useSetDrawerOpen()
  return useCallback(() => {
    closeAlfDialogs()
    setDrawerOpen(false)
    magicModal.hideAll()
  }, [closeAlfDialogs, setDrawerOpen])
}
