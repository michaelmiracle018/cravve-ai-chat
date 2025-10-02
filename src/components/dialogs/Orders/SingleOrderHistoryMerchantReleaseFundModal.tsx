import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {addCommas} from '#/utils/addCommas'

interface Props {
  dialogControl: Dialog.DialogControlProps
}

export default function SingleOrderHistoryMerchantReleaseFundModal({
  dialogControl,
}: Props) {
  const {_} = useLingui()
  const t = useTheme()
  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <Text style={[a.font_bold, a.text_lg]}>
            <Trans>Release Fund</Trans>
          </Text>

          <Text style={[a.text_lg, a.font_medium, a.mt_md]}>
            <Trans>This is an offline payment</Trans>
          </Text>

          <View style={[a.mt_md]}>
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

            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>Kindly confirm that a payment of</Trans>{' '}
                <Text style={[a.text_md, {color: t.palette.primary_600}]}>
                  {'GHS'} {addCommas(Number(1000))}
                </Text>{' '}
                <Trans>has been deposited into</Trans>{' '}
                <Text style={[a.text_md, {color: t.palette.primary_600}]}>
                  {'Miracle Michael'} ({'Access Bank'})
                </Text>{' '}
                <Trans>from the customer before proceeding.</Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  Make sure to verify the exact amount before the release of
                  funds.
                </Trans>
              </Text>
            </UserNote>

            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>Make sure to verify the sender's name</Trans>
                <Text style={[a.text_md, {color: t.palette.primary_600}]}>
                  {' '}
                  {false || 'Miracle Miracle'}
                </Text>{' '}
                <Text style={[a.text_md]}>before releasing funds.</Text>
              </Text>
            </UserNote>

            <Text style={[a.mt_xs, a.text_md]}>
              <Trans>By clicking</Trans>{' '}
              <Text style={[a.font_bold, a.text_md]}>
                <Trans>Proceed</Trans>
              </Text>{' '}
              you've agreed that you have read the note to ensure a safe
              transaction.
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
