import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useQueryClient} from '@tanstack/react-query'

import {useCloseAllActiveElements} from '#/state/util'
import {atoms as a, useTheme} from '#/alf'
import {useAuthStore} from '#/stores/authStore'
import {Button, ButtonText} from '../Button'
import SuccessSign from '../CustomSign/SuccessSign'
import {Text} from '../Typography'
import {useMagicModal} from './components/MagicModalProvider'
import MagicModalInner from './MagicModalInner'

export default function ChangePasswordMagicModal() {
  const t = useTheme()
  const {hide} = useMagicModal()
  const queryClient = useQueryClient()
  const {logUserOut, removeUserAccountType} = useAuthStore()
  const closeAllActiveElement = useCloseAllActiveElements()

  const handleSignOutUser = async () => {
    queryClient.clear()
    await logUserOut()
    await removeUserAccountType()
    hide()
    closeAllActiveElement()
  }

  return (
    <MagicModalInner>
      <View style={[a.justify_center, a.align_center]}>
        <SuccessSign />
      </View>
      <Text style={[a.text_md, a.font_bold, a.text_center, a.mt_xl]}>
        <Trans>Password changed successfully</Trans>
      </Text>
      <Text style={[a.text_sm, a.text_center, a.mt_lg]}>
        <Trans>Continue to login with your new password</Trans>
      </Text>
      <View>
        <Button
          style={[a.mt_5xl, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={false}
          onPress={handleSignOutUser}>
          <ButtonText>
            <Trans>Continue</Trans>
          </ButtonText>
        </Button>
      </View>
    </MagicModalInner>
  )
}
