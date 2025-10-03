import {View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '../Button'
import WarningSign from '../CustomSign/WarningSign'
import {Loader} from '../Loader'
import {Text} from '../Typography'
import {useMagicModal} from './components/MagicModalProvider'
import MagicModalInner from './MagicModalInner'

export default function MarketAdWarningMagicModal() {
  const t = useTheme()
  const {hide} = useMagicModal()

  return (
    <MagicModalInner>
      <View style={[a.justify_center, a.align_center]}>
        <WarningSign />
      </View>
      <Text style={[a.text_md, a.font_bold, a.text_center, a.mt_xl]}>
        <Trans>You created this Ad</Trans>
      </Text>
      <Text style={[a.text_sm, a.text_center, a.mt_lg]}>
        <Trans>You can not make an order for an advert you created.</Trans>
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
