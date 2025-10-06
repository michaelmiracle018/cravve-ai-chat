import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import * as Dialog from '#/components/Dialog'
import {Text} from '../Typography'
import UserNote from '../UserNote'

interface Props {
  dialogControl: Dialog.DialogControlProps
}

export default function BecomeAnAgentDialog({dialogControl}: Props) {
  const {_} = useLingui()
  const t = useTheme()

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <View style={[a.mt_lg]}>
            <Text
              style={[
                a.font_bold,
                a.text_md,
                a.text_center,
                a.rounded_xs,
                {backgroundColor: t.palette.warning_200, width: 50},
              ]}>
              <Trans>Note</Trans>
            </Text>
            <UserNote containerStyle={a.mt_xs}>
              <Text style={[a.font_bold]}>
                <Trans>Contact us</Trans>
              </Text>
            </UserNote>
          </View>
        </View>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
