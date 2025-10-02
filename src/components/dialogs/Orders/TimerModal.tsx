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
  userType: string
}

export default function TimerModal({dialogControl, userType}: Props) {
  const {_} = useLingui()

  console.log(userType, 'KK')

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <Text style={[a.font_bold, a.text_lg]}>
            <Trans>Payment Timer Limit</Trans>
          </Text>
          <View style={[a.mt_md]}>
            {userType === 'INDIVIDUAL' ? (
              <Text>
                <Trans>
                  You have 10 minutes to make the payment before the order is
                  canceled.
                </Trans>
              </Text>
            ) : (
              <Text>
                <Trans>
                  Timely approval is required—kindly approve the order within 5
                  minutes in accordance with the app’s terms.
                </Trans>
              </Text>
            )}
          </View>
          <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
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
