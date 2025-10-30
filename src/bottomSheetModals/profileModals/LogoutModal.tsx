import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useQueryClient} from '@tanstack/react-query'

import {type NavigationProp} from '#/lib/routes/types'
import {isIOS} from '#/platform/detection'
import {useCloseAllActiveElements} from '#/state/util'
import {atoms as a} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {H1, Text} from '#/components/Typography'
import {getSecureStorage} from '#/App.native'
import {useDetachModalControls} from '#/context/DetachModal'
import {useAuthStore} from '#/stores/authStore'
import ModalInner from '../ModalInner'
import {ModalSheetScrollView} from '../ModalsExport'

export const snapPoints = isIOS ? ['45%'] : ['50%']
export const enablePanDownToClose = true
export const deactivateBackDrop = false
export const detach = false
export const bottomInset = 0
export const marginHorizontal = 0
export const enableDynamicSizing = true

export function Component() {
  const queryClient = useQueryClient()
  const secure = getSecureStorage()
  const {logUserOut, removeUserAccountType} = useAuthStore()
  const closeAllModalsActivity = useCloseAllActiveElements()
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const {closeDetachModal} = useDetachModalControls()

  const handleLogUserOut = async () => {
    secure.delete('VerifyNewDeviceLogin')
    await logUserOut()
    await removeUserAccountType()
    closeAllModalsActivity()
    queryClient.clear()
    navigation.navigate('LoginScreen')
  }

  return (
    <ModalSheetScrollView>
      <ModalInner>
        <H1 style={[a.text_xl]}>
          <Trans>Sign out?</Trans>
        </H1>
        <Text style={[a.my_lg, a.text_md]}>
          <Trans>You will be signed out of your account.</Trans>
        </Text>

        <Button
          color="negative"
          size={'large'}
          label={`Confirm`}
          onPress={handleLogUserOut}
          testID={'confirm'}>
          <ButtonText>{_(msg`Confirm`)}</ButtonText>
        </Button>

        <Button
          style={[a.mt_xl]}
          color="secondary"
          size={'large'}
          label={`Confirm`}
          onPress={closeDetachModal}
          testID={'confirm'}>
          <ButtonText>{_(msg`Cancel`)}</ButtonText>
        </Button>
      </ModalInner>
    </ModalSheetScrollView>
  )
}
