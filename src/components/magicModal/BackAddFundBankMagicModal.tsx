import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a} from '#/alf'
import {Button, ButtonText} from '../Button'
import WarningSign from '../CustomSign/WarningSign'
import {Text} from '../Typography'
import {useMagicModal} from './components/MagicModalProvider'
import MagicModalInner from './MagicModalInner'

export default function BackAddFundBankMagicModal() {
  const {hide} = useMagicModal()
  const navigation = useNavigation<NavigationProp>()

  return (
    <MagicModalInner>
      <View style={[a.justify_center, a.align_center]}>
        <WarningSign />
      </View>
      <Text style={[a.text_md, a.font_bold, a.text_center, a.mt_xl]}>
        <Trans>Do you want to go back?</Trans>
      </Text>
      <Text style={[a.text_sm, a.text_center, a.mt_lg]}>
        <Trans>If you go back, you will lose the data.</Trans>
      </Text>
      <View style={[a.flex_row, a.justify_between, a.align_center, a.gap_md]}>
        <View style={[a.flex_1]}>
          <Button
            style={[a.mt_3xl]}
            label="Login"
            color="negative_subtle"
            size="large"
            disabled={false}
            onPress={() => {
              hide()
              navigation.goBack()
            }}>
            <ButtonText>
              <Trans>Yes</Trans>
            </ButtonText>
          </Button>
        </View>

        <View style={[a.flex_1]}>
          <Button
            style={[a.mt_2xl]}
            label="Login"
            color="primary_subtle"
            size="large"
            disabled={false}
            onPress={() => {
              hide()
            }}>
            <ButtonText>
              <Trans>No</Trans>
            </ButtonText>
          </Button>
        </View>
      </View>
    </MagicModalInner>
  )
}
