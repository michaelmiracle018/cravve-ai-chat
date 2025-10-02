import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {
  useOrderHistorySelector,
  useOrderHistorySelectorControl,
} from '#/screens/Orders/context/orderHistoryContext'
import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {Text} from '#/components/Typography'
import SingleOrderHistoryCustomerReleaseFundModal from './SingleOrderHistoryCustomerReleaseFundModal'

interface Props {
  dialogControl: Dialog.DialogControlProps
}

export default function CustomerConfirmOrderPaymentModeModal({
  dialogControl,
}: Props) {
  const {_} = useLingui()
  const t = useTheme()
  const {setSelectPaymentSource} = useOrderHistorySelectorControl()
  const {selectPaymentSource} = useOrderHistorySelector()
  const singleOrderHistoryCustomerReleaseFundModalControl =
    Dialog.useDialogControl()

  const paymentSource = [
    {
      id: 'djdh33',
      title: 'OFFLINE',
      transSelect: _(msg`Offline`),
      select: 'OFFLINE',
      desc: _(msg`Pay from your preferred source of fund`),
    },
    {
      id: 'djhhh9999',
      title: 'WALLET_FUNDS',
      transSelect: _(msg`Wallet Funds`),
      select: 'WALLET_FUNDS',
      desc: _(msg`Pay from the app wallet`),
    },
  ]
  return (
    <>
      <Dialog.Outer control={dialogControl}>
        <Dialog.Handle />
        <Dialog.ScrollableInner label={_(msg` user infor`)}>
          <View>
            <Text style={[a.font_bold, a.text_lg]}>
              <Trans>Payment Type</Trans>
            </Text>
            {paymentSource.map(({id, select, transSelect, desc}) => {
              return (
                <Button
                  style={[
                    a.border,
                    a.my_lg,
                    a.rounded_lg,
                    a.justify_start,
                    {
                      borderWidth: 1.5,
                      borderColor:
                        select === selectPaymentSource
                          ? t.palette.primary_400
                          : t.palette.contrast_500,
                    },
                  ]}
                  key={id}
                  size="small"
                  label={_(msg`account selection`)}
                  onPress={() => {
                    setSelectPaymentSource(select)
                    if (select === 'OFFLINE') {
                      //   handleOpenOfflinePayModal()
                    } else if (select === 'WALLET_FUNDS') {
                      dialogControl.close()
                      singleOrderHistoryCustomerReleaseFundModalControl.open()
                    }
                  }}>
                  <View>
                    <View
                      style={[
                        //   a.p_sm,
                        a.flex_row,
                        a.justify_center,
                        a.align_center,
                        a.gap_md,
                      ]}>
                      <View>
                        <Text style={[a.text_md, a.font_medium]}>
                          {transSelect}
                        </Text>
                        <Text style={[a.mt_sm]}>{desc}</Text>
                      </View>
                    </View>
                  </View>
                </Button>
              )
            })}
          </View>
          <Dialog.Close />
        </Dialog.ScrollableInner>
      </Dialog.Outer>

      <SingleOrderHistoryCustomerReleaseFundModal
        dialogControl={singleOrderHistoryCustomerReleaseFundModalControl}
      />
    </>
  )
}
