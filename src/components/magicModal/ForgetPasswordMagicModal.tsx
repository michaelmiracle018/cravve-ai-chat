import {View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '../Button'
import SuccessSign from '../CustomSign/SuccessSign'
import {Loader} from '../Loader'
import {Text} from '../Typography'
import {useMagicModal} from './components/MagicModalProvider'
import MagicModalInner from './MagicModalInner'

export default function ForgetPasswordMagicModal() {
  const t = useTheme()
  const {hide} = useMagicModal()

  return (
    <MagicModalInner>
      <View style={[a.justify_center, a.align_center]}>
        <SuccessSign />
      </View>
      <Text style={[a.text_md, a.font_bold, a.text_center, a.mt_xl]}>
        <Trans>Password Reset Successfully</Trans>
      </Text>
      <Text style={[a.text_sm, a.text_center, a.mt_lg]}>
        <Trans>Continue to login with your newly created password.</Trans>
      </Text>
      <View>
        <Button
          style={[a.mt_5xl, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={false}
          onPress={() => {
            hide()
          }}>
          <ButtonText>
            <Trans>Close</Trans>
          </ButtonText>
          {false && <ButtonIcon icon={Loader} />}
        </Button>
      </View>
    </MagicModalInner>
  )
}
