/* eslint-disable react-compiler/react-compiler */
import {createElement, useCallback, useRef} from 'react'

import {magicModal} from '#/components/magicModal'
import {initSecureStorage} from '#/utils/secureStorage'
import {AnnouncementModal} from './AnnouncementModal'

const ACTIVE_ANNOUNCEMENT_ID: string | null = null //*  e.g., 'ANNOUNCEMENT_ID_jan_06_2026' or 'none' to completely remove the modal
const STORAGE_KEY = 'last_seen_announcement_id'

const globalSession = {
  isModalActive: false,
}

export function useAnnouncement() {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showAnnouncement = useCallback(async () => {
    if (globalSession.isModalActive) return
    globalSession.isModalActive = true

    try {
      if (!ACTIVE_ANNOUNCEMENT_ID || ACTIVE_ANNOUNCEMENT_ID === 'none') {
        globalSession.isModalActive = false
        return
      }

      const storage = await initSecureStorage()
      const lastSeenId = storage.getString(STORAGE_KEY)

      if (lastSeenId === ACTIVE_ANNOUNCEMENT_ID) {
        globalSession.isModalActive = false
        return
      }

      timeoutRef.current = setTimeout(() => {
        magicModal.show(
          () =>
            createElement(AnnouncementModal, {
              onDone: () => {
                storage.set(STORAGE_KEY, ACTIVE_ANNOUNCEMENT_ID)
                globalSession.isModalActive = false
                magicModal.hide(undefined)
              },
            }),
          {
            onBackButtonPress: () => {},
            onBackdropPress: () => {},
            swipeDirection: undefined,
          },
        )
      }, 500)
    } catch (error) {
      globalSession.isModalActive = false
    }
  }, [])

  return {showAnnouncement}
}
