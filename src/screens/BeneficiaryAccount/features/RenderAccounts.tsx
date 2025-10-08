import {memo} from 'react'
import {View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import DeletePaymentAccount from '#/components/dialogs/DeletePaymentAccount'
import {Text} from '#/components/Typography'
import {Feather} from '#/constants/icons'
import {type AllPaymentDetailsProps} from '#/types'

function RenderAccounts({
  accountName,
  accountNumber,
  bankName,
  _id,
  currency,
}: AllPaymentDetailsProps) {
  const t = useTheme()
  const {_} = useLingui()
  const deleteAccountDialogControl = Dialog.useDialogControl()

  return (
    <>
      <View style={[a.my_lg]}>
        <View
          style={[
            a.border,
            a.rounded_sm,
            a.px_xs,
            a.py_md,
            {borderColor: t.palette.contrast_25, borderWidth: 1.5},
          ]}>
          <View style={[a.flex_row, a.justify_between, a.align_end]}>
            <View>
              <Text style={[a.font_normal, a.text_md]}>{bankName}</Text>
              <Text style={[a.font_normal, a.text_md, a.mt_md]}>
                {accountName}
              </Text>
              <Text style={[a.font_normal, a.text_md, a.mt_md]}>
                {accountNumber}
              </Text>
              <Text style={[a.font_normal, a.text_md, a.mt_md]}>
                {currency}
              </Text>
            </View>
            <View>
              <Button
                style={[
                  a.justify_between,
                  a.flex_row,
                  a.align_center,
                  a.mt_3xl,
                ]}
                testID="Delete fx quote"
                label={_(msg`Delete fx quote`)}
                onPress={() => deleteAccountDialogControl.open()}>
                <View style={[a.flex_row, a.gap_sm, a.align_center]}>
                  <View
                    style={[
                      a.justify_center,
                      a.align_center,
                      a.rounded_full,
                      {
                        backgroundColor: t.palette.negative_25,
                        width: 38,
                        height: 38,
                      },
                    ]}>
                    <Feather
                      name="trash-2"
                      size={17}
                      style={[{color: t.palette.negative_500}]}
                    />
                  </View>
                </View>
              </Button>
            </View>
          </View>
        </View>
      </View>
      <DeletePaymentAccount
        dialogControl={deleteAccountDialogControl}
        accountName={accountName}
        accountNumber={accountNumber}
        bankName={bankName}
        id={_id}
        currency={currency}
      />
    </>
  )
}

export default memo(RenderAccounts)
