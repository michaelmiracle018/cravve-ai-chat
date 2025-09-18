import {useMemo} from 'react'
import {ACTIVE_UPDATE_ID} from '#/components/PolicyUpdateOverlay/config'
import {logger} from '#/components/PolicyUpdateOverlay/logger'
import {IS_DEV} from '#/env'
import {device, useStorage} from '#/storage'

export type PolicyUpdateState = {
  completed: boolean
  complete: () => void
}

export function usePolicyUpdateState({
  enabled,
}: {
  /**
   * Used to skip the policy update overlay until we're actually ready to
   * show it.
   */
  enabled: boolean
}) {
  const deviceStorage = useStorage(device, [ACTIVE_UPDATE_ID])
  const debugOverride =
    !!useStorage(device, ['policyUpdateDebugOverride'])[0] && IS_DEV

  return useMemo(() => {
    /**
     * If not enabled, then just return a completed state so the app functions
     * as normal.
     */
    if (!enabled) {
      return {
        completed: true,
        complete() {},
      }
    }

    const nuxIsReady = 'ready'
    const [completedForDevice, setCompletedForDevice] = deviceStorage

    const completed = computeCompletedState({
      completedForDevice,
    })

    if (!debugOverride) {
      syncCompletedState({
        completedForDevice,
        setCompletedForDevice,
      })
    }

    return {
      completed,
      complete() {
        logger.debug(`user completed`)
        // save({
        //   id: ACTIVE_UPDATE_ID,
        //   completed: true,
        //   data: undefined,
        // })
        setCompletedForDevice(true)
      },
    }
  }, [enabled, deviceStorage, debugOverride])
}

export function computeCompletedState({
  completedForDevice,
}: {
  completedForDevice: boolean | undefined
}): boolean {
  /**
   * Assume completed to prevent flash
   */
  let completed = true

  /**
   * Override with optimistic state or device state
   */
  if (!!completedForDevice) {
    completed = true
  }

  return completed
}

export function syncCompletedState({
  completedForDevice,
  setCompletedForDevice,
}: {
  completedForDevice: boolean | undefined
  setCompletedForDevice: (value: boolean) => void
}) {
  /*
   * Sync device state to server state for this account
   */
  if (!!completedForDevice) {
    logger.debug(`syncing device state to server state`)
  } else if (!completedForDevice) {
    logger.debug(`syncing server state to device state`)
    /*
     * Sync server state to device state
     */
    setCompletedForDevice(true)
  }
}
