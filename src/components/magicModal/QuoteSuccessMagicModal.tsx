import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '../Button'
import SuccessSign from '../CustomSign/SuccessSign'
import {Text} from '../Typography'
import {useMagicModal} from './components/MagicModalProvider'
import MagicModalInner from './MagicModalInner'

interface Props {
  title: string
}

export default function QuoteSuccessMagicModal({title}: Props) {
  const t = useTheme()
  const {hide} = useMagicModal()
  const navigation = useNavigation<NavigationProp>()

  return (
    <MagicModalInner>
      <View style={[a.justify_center, a.align_center]}>
        <SuccessSign />
      </View>
      <Text style={[a.text_md, a.font_bold, a.text_center, a.mt_xl]}>
        {title}
      </Text>
      <Text style={[a.text_sm, a.text_center, a.mt_lg]}>
        <Trans>Your quote is now live on the market.</Trans>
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
            navigation.goBack()
          }}>
          <ButtonText>
            <Trans>Close</Trans>
          </ButtonText>
        </Button>
      </View>
    </MagicModalInner>
  )
}
