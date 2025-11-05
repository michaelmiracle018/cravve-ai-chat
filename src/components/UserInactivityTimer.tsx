import {useEffect, useState} from 'react'
import {View} from 'react-native'
import UserInactivity from 'react-native-user-inactivity'

import useAppState from '#/lib/hooks/useAppState'
import {useAutoLockSelector} from '#/screens/Profile/context/autoLock'
import ModalDisplay from './ModalDisplay/ModalDisplay'
import VerifyPinUserInactivity from './PinLock/VerifyPinUserInactivity'

export default function UserInactivityTimer({
  children,
}: {
  children: React.ReactNode
}) {
  const [active, setActive] = useState(true)
  const {autoLockTime} = useAutoLockSelector()

  const [openLockModal, setOpenLockModal] = useState(false)
  const {appState} = useAppState({
    onBackground: () => {
      if (autoLockTime?.value === 'immediately') {
        setOpenLockModal(true)
      }
    },
  })

  useEffect(() => {
    if (!autoLockTime || openLockModal) return

    const isImmediate = autoLockTime.value === 'immediately'
    if (isImmediate) {
      if (!active) {
        setOpenLockModal(true)
      }
      return
    }

    // non-immediate: lock when inactive
    if (!active) {
      setOpenLockModal(true)
    }
  }, [active, appState, autoLockTime, openLockModal])

  return (
    <>
      <View style={{flex: 1}}>
        <UserInactivity
          isActive={active}
          timeForInactivity={
            autoLockTime.value === 'immediately'
              ? 3 * 60 * 1000
              : autoLockTime.time * 60 * 1000
          }
          onAction={isActive => {
            setActive(isActive)
          }}
          style={{flex: 1}}>
          {children}
        </UserInactivity>
        <ModalDisplay fullscreen isVisible={openLockModal}>
          <VerifyPinUserInactivity
            setOpenLockModal={setOpenLockModal}
            setActive={setActive}
          />
        </ModalDisplay>
      </View>
    </>
  )
}
