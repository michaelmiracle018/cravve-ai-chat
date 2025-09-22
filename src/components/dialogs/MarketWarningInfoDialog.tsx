import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import * as Dialog from '#/components/Dialog'
import {Button, ButtonText} from '../Button'
import {Text} from '../Typography'

interface Props {
  dialogControl: Dialog.DialogControlProps
}

export default function MarketWarningInfoDialog({dialogControl}: Props) {
  const {_} = useLingui()
  const t = useTheme()

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <Text
            style={[
              a.font_bold,
              a.text_xl,
              a.mt_xl,
              a.text_center,
              {color: t.palette.warning_500},
            ]}>
            <Trans>You created this Ad</Trans>
          </Text>
          <Text style={[a.font_bold, a.text_xl, a.mt_xl, a.text_center]}>
            <Trans>You created this Ad</Trans>
          </Text>
          <Text style={[a.font_normal, a.text_md, a.mt_xl]}>
            <Trans>You can not make an order for an advert you created.</Trans>
          </Text>
        </View>
        <Button
          style={[a.mt_2xl, a.flex_1]}
          label="Cancel"
          color="primary_subtle"
          size="large"
          disabled={false}
          onPress={() => dialogControl.close()}>
          <ButtonText style={[a.text_left, a.font_bold]}>
            <Trans>Cancel</Trans>
          </ButtonText>
        </Button>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
