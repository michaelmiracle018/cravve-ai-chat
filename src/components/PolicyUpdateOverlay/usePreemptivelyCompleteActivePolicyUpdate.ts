import {useCallback} from 'react'

import {ACTIVE_UPDATE_ID} from '#/components/PolicyUpdateOverlay/config'
import {device, useStorage} from '#/storage'

/*
 * Marks the active policy update as completed in device storage.
 * `usePolicyUpdateState` will react to this and replicate this status in the
 * server NUX state for this account.
 */
export function usePreemptivelyCompleteActivePolicyUpdate() {
  const [_completedForDevice, setCompletedForDevice] = useStorage(device, [
    ACTIVE_UPDATE_ID,
  ])

  return useCallback(() => {
    setCompletedForDevice(true)
  }, [setCompletedForDevice])
}
