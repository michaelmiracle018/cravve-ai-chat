import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {
  type QueryObserverResult,
  type RefetchOptions,
} from '@tanstack/react-query'

import {type NavigationProp} from '#/lib/routes/types'
import {
  useOrderHistorySelector,
  useOrderHistorySelectorControl,
} from '#/screens/Orders/context/orderHistoryContext'
import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {magicModal} from '#/components/magicModal'
import SingleOrderHistoryCustomerReleaseFundMagicModal from '#/components/magicModal/SingleOrderHistoryCustomerReleaseFundMagicModal'
import {Text} from '#/components/Typography'
import {type Orederprops} from '#/types'

interface Props {
  dialogControl: Dialog.DialogControlProps
  refetchSingleOrder: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<any, Error>>
  id: string
  singleOrderData: Orederprops
}

export default function CustomerConfirmOrderPaymentModeModal({
  dialogControl,
  refetchSingleOrder,
  id,
  singleOrderData,
}: Props) {
  const {_} = useLingui()
  const t = useTheme()
  const {setSelectPaymentSource} = useOrderHistorySelectorControl()
  const {selectPaymentSource} = useOrderHistorySelector()

  const navigation = useNavigation<NavigationProp>()

  const showChangePasswordMagicModal = async () => {
    magicModal.show(
      () => (
        <SingleOrderHistoryCustomerReleaseFundMagicModal
          refetchSingleOrder={refetchSingleOrder}
          id={id}
          singleOrderData={singleOrderData}
        />
      ),
      {
        onBackButtonPress: () => {},
        onBackdropPress: () => {},
        swipeDirection: undefined,
        style: {
          padding: 8,
        },
      },
    )
  }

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
                      dialogControl.close()
                      navigation.navigate('OfflinePaymentScreen', {
                        singleOrderData,
                        id,
                        refetchSingleOrder,
                      })
                    } else if (select === 'WALLET_FUNDS') {
                      dialogControl.close()
                      showChangePasswordMagicModal()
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
    </>
  )
}
