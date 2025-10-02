import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'

interface Props {
  dialogControl: Dialog.DialogControlProps
}

export default function SingleOrderHistoryCustomerReleaseFundModal({
  dialogControl,
}: Props) {
  const {_} = useLingui()
  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <Text style={[a.font_bold, a.text_lg]}>
            <Trans>Release Fund</Trans>
          </Text>

          <View style={[a.mt_md]}>
            <Text style={[a.mt_xs, a.text_md]}>
              <Trans>By clicking</Trans>{' '}
              <Text style={[a.font_bold, a.text_md]}>
                <Trans>Proceed</Trans>
              </Text>{' '}
              you've agreed that you want to transfer funds from your app
              wallet.
            </Text>
          </View>

          <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
            <Button
              style={[a.w_full]}
              label="Login"
              color="primary"
              size="large"
              disabled={false}
              onPress={() => {}}>
              <ButtonText>
                <Trans>Proceed</Trans>
              </ButtonText>
            </Button>
            <Button
              style={[a.w_full, a.mt_sm]}
              label="Login"
              color="secondary"
              size="large"
              disabled={false}
              onPress={() => dialogControl.close()}>
              <ButtonText>
                <Trans>Cancel</Trans>
              </ButtonText>
              {false && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
