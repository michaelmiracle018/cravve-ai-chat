import {View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '../Button'
import WarningSign from '../CustomSign/WarningSign'
import {Loader} from '../Loader'
import {Text} from '../Typography'
import {useMagicModal} from './components/MagicModalProvider'
import MagicModalInner from './MagicModalInner'

export default function PersonalInformationMagicModal() {
  const t = useTheme()
  const {hide} = useMagicModal()

  return (
    <MagicModalInner>
      <View style={[a.justify_center, a.align_center]}>
        <WarningSign />
      </View>
      <Text style={[a.text_md, a.font_medium, a.text_center, a.mt_xl]}>
        <Trans>
          Please ensure that the provided information should correspond to your
          [Passport or ID Card] information.
        </Trans>
      </Text>
      <Text style={[a.text_sm, a.text_center, a.mt_lg]}>
        <Trans>
          Information provided will be verified against your KYC/KYB (Know Your
          Customer/Know Your Business) or business document verification.
        </Trans>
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
