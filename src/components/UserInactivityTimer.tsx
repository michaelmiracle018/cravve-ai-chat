import {useEffect, useState} from 'react'
import {View} from 'react-native'
import UserInactivity from 'react-native-user-inactivity'

import useAppState from '#/lib/hooks/useAppState'
import ModalDisplay from './ModalDisplay/ModalDisplay'
import VerifyPinUserInactivity from './PinLock/VerifyPinUserInactivity'

export default function UserInactivityTimer({
  children,
}: {
  children: React.ReactNode
}) {
  const [active, setActive] = useState(true)

  const [openLockModal, setOpenLockModal] = useState(false)
  const {appState} = useAppState()

  useEffect(() => {
    if (openLockModal) return
    if (!active || appState === 'background') {
      setOpenLockModal(true)
    } else {
      return
    }
  }, [active, appState, openLockModal])

  return (
    <>
      <View style={{flex: 1}}>
        <UserInactivity
          isActive={active}
          timeForInactivity={3000 * 60}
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
