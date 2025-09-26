/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback} from 'react'
import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useNavigation} from '@react-navigation/native'

import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '../Button'
import WarningSign from '../CustomSign/WarningSign'
import {Text} from '../Typography'
import {useMagicModal} from './components/MagicModalProvider'
import MagicModalInner from './MagicModalInner'

export default function BackAddFundBankMagicModal() {
  const t = useTheme()
  const {hide} = useMagicModal()
  const navigation = useNavigation<NavigationProp>()
  const onPressBack = useCallback(() => {
    hide()
    navigation.goBack()
  }, [navigation])

  return (
    <MagicModalInner>
      <View style={[a.justify_center, a.align_center]}>
        <WarningSign />
      </View>
      <Text style={[a.text_md, a.font_bold, a.text_center, a.mt_xl]}>
        <Trans>Do you want to go back?</Trans>
      </Text>
      <Text style={[a.text_sm, a.text_center, a.mt_lg]}>
        <Trans>
          If you go back, you will have to generate a new account details.
        </Trans>
      </Text>
      <View>
        <Button
          style={[a.mt_3xl, {backgroundColor: t.palette.primary_600}]}
          label="Login"
          color="primary"
          size="large"
          disabled={false}
          onPress={onPressBack}>
          <ButtonText>
            <Trans>Close</Trans>
          </ButtonText>
        </Button>
      </View>
    </MagicModalInner>
  )
}
