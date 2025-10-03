import {useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

// import {useNavigation} from '@react-navigation/native'
// import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {
  OrderMessageApprovedSign,
  OrderMessageErrorSign,
  OrderMessagePendingSign,
  OrderMessageProcessingSign,
  OrderMessageSuccessSign,
} from '#/components/CustomSign/orderMessageSign'
import * as Dialog from '#/components/Dialog'
import ApprovedCustomerOrderModal from '#/components/dialogs/Orders/ApprovedCustomerOrderModal'
import CustomerConfirmOrderPaymentModeModal from '#/components/dialogs/Orders/CustomerConfirmOrderPaymentModeModal'
import SingleOrderHistoryCancelOrderModal from '#/components/dialogs/Orders/SingleOrderHistoryCancelOrderModal'
import SingleOrderHistoryMerchantReleaseFundModal from '#/components/dialogs/Orders/SingleOrderHistoryMerchantReleaseFundModal'
import TimerModal from '#/components/dialogs/Orders/TimerModal'
import FormattedDate from '#/components/FormattedDate'
import * as Layout from '#/components/Layout'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {FontAwesome5} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'
// import Timer from '#/components/Timer/Timer'
import OrderTextInfo from './features/OrderTextInfo'

export default function SingleTransaction() {
  const t = useTheme()
  const {_} = useLingui()
  const [userType] = useState('INDIVIDUAL')
  const status = 'PENDING'
  const approvedOrder = null
  const customerConfirmOrderPaymentModeModalControl = Dialog.useDialogControl()
  const approvedCustomerOrderModalControl = Dialog.useDialogControl()
  const singleOrderHistoryCancelOrderModalControl = Dialog.useDialogControl()
  const singleOrderHistoryMerchantReleaseFundModalControl =
    Dialog.useDialogControl()
  const timerModalControl = Dialog.useDialogControl()
  // const { showPinLock } = usePinLock()

  // async function verifyUser() {
  //   const pin = await showPinLock()
  //   if (pin) {
  //     console.log('User verified with PIN:', pin)
  //   } else {
  //     console.log('User cancelled')
  //   }
  // }

  // SingleOrderHistoryMerchantReleaseFundModal

  // const navigation = useNavigation<NavigationProp>()

  //   const openApprovedTimerModal = () => {
  //     setUserType("BUSINESS")
  //     timerModalControl.open()
  //   }

  //   const openUserPayTimerModal = () => {
  //     setUserType("INDIVIDUAL")
  // timerModalControl.open()
  //   }

  const statusConfig: Record<string, {color: string; label: string}> = {
    PENDING: {color: Colors.warning, label: 'PENDING'},
    FAILED: {color: Colors.danger, label: 'FAILED'},
    APPROVED: {color: Colors.primary, label: 'APPROVED'},
    SUCCESS: {color: Colors.light_green, label: 'SUCCESS'},
    PROCESSING: {color: Colors.pink_clr, label: 'PROCESSING'},
    CANCELLED: {color: Colors.danger, label: 'This order was cancelled'},
  }
  const currentStatus = status ?? 'PENDING'
  const {color, label} = statusConfig[currentStatus] ?? statusConfig.PENDING
  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
        <Layout.Header.Outer>
          <Layout.Header.BackButton />
          <Layout.Header.Content>
            <Layout.Header.TitleText>
              <Trans>Order Details</Trans>
            </Layout.Header.TitleText>
          </Layout.Header.Content>
          <Layout.Header.Slot />
        </Layout.Header.Outer>
        <Layout.Content keyboardShouldPersistTaps="handled">
          <View style={[a.px_lg, a.mt_3xl]}>
            <View
              style={[a.flex_row, a.justify_center, a.align_center, a.gap_sm]}>
              <View>
                {status === 'PENDING' ? (
                  <OrderMessagePendingSign />
                ) : status === 'FAILED' ? (
                  <OrderMessageErrorSign />
                ) : status === 'SUCCESS' ? (
                  <OrderMessageSuccessSign />
                ) : status === 'APPROVED' ? (
                  <OrderMessageApprovedSign />
                ) : status === 'PROCESSING' ? (
                  <OrderMessageProcessingSign />
                ) : (
                  status === 'CANCELLED' && <OrderMessageErrorSign />
                )}
              </View>
              <View>
                <View>
                  {approvedOrder === 'APPROVED' ? (
                    <Text
                      style={[
                        {color: t.palette.primary_500},
                        a.font_medium,
                        a.text_md,
                      ]}>
                      APPROVED
                    </Text>
                  ) : approvedOrder === 'CANCELLED' ? (
                    <Text
                      style={[
                        {color: t.palette.negative_500},
                        a.font_medium,
                        a.text_md,
                      ]}>
                      This order is cancelled
                    </Text>
                  ) : (
                    <Text style={[{color}, a.font_medium, a.text_md]}>
                      {label}
                    </Text>
                  )}
                </View>
              </View>
            </View>

            <View style={[a.mt_md]}>
              <Text style={[a.text_center, a.font_bold, a.text_xl, a.italic]}>
                {'GHS'} {addCommas(Number(1000))}
              </Text>
            </View>
            <View>
              {true && (
                <>
                  {status === 'PENDING' && (
                    <Text
                      style={[
                        a.font_normal,
                        a.text_sm,
                        a.text_center,
                        a.my_md,
                      ]}>
                      <Trans>
                        This order will soon be approved by the merchant
                      </Trans>
                    </Text>
                  )}
                </>
              )}
            </View>
            <View
              style={[a.flex_row, a.justify_start, a.align_center, a.gap_sm]}>
              <Text style={[a.text_md, a.font_bold]}>{'NGN'}</Text>
              <FontAwesome5
                name="exchange-alt"
                size={18}
                style={[{color: t.palette.contrast_900}]}
              />
              <Text style={[a.text_md, a.font_bold]}>{'GHS'}</Text>
            </View>
            <View
              style={[a.flex_row, a.align_center, a.gap_xs, a.mt_md, a.mb_md]}>
              <Text style={[a.text_md]}>NGN</Text>
              <Text style={[a.text_md]}>1000</Text>
              <Text style={[a.text_md]}>=</Text>
              <Text style={[a.text_md]}>GHS</Text>
              <Text style={[a.text_md]}>8.5</Text>
            </View>
            <View>
              {/* {status === 'PENDING' && (
                      <View style={[a.justify_end, a.align_end]}>
                        <Timer
                          timeStamp={''}
                          timeToStop={5}
                        //   handlePress={() => openApprovedTimerModal()}
                        //   disabled={user?._id === loginUserID}
                          status="pending"
                        //   refetchSingleOrder={refetchSingleOrder}
                        />
                      </View>
                    )} */}
              {/* THIS IS APPROVAL TIMER */}
              {/* {status === 'PENDING' && (
                      <View style={[a.justify_end, a.align_end]}>
                        <Timer
                          timeStamp={''}
                          timeToStop={10}
                        //   handlePress={() => openUserPayTimerModal()}
                        //   disabled={user?._id !== loginUserID}
                          status="approved"
                        //   refetchSingleOrder={refetchSingleOrder}
                        />
                      </View>
                    )} */}
            </View>
            <View style={[a.mt_lg]}>
              <View
                style={[
                  a.border,
                  a.rounded_xs,
                  a.px_xs,
                  a.py_md,
                  {borderColor: t.palette.contrast_25, borderWidth: 1.5},
                ]}>
                <View
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.my_lg,
                  ]}>
                  <Text style={[a.font_bold, a.text_md]}>
                    <Trans>Agent Name</Trans>
                  </Text>
                  <Text style={[a.text_md]}>Miracle Michael</Text>
                </View>
                <OrderTextInfo
                  title={_(msg`Order Number`)}
                  text={'73893999939988'}
                  withCurrency={false}
                  canCopyText={true}
                  style={[a.mt_sm]}
                />

                <OrderTextInfo
                  title={_(msg`You'll Pay`)}
                  text={addCommas(Number(3000))}
                  withCurrency={true}
                  currency="NGN"
                  style={[a.mt_2xl]}
                />
                <OrderTextInfo
                  title={_(msg`Amount We'll Convert`)}
                  text={addCommas(Number(3000))}
                  withCurrency={true}
                  currency="NGN"
                  style={[a.mt_2xl]}
                />
                <OrderTextInfo
                  title={_(msg`Service Charge`)}
                  text={addCommas(Number(5000))}
                  withCurrency={true}
                  canCopyText={false}
                  currency={'NGN'}
                  style={[a.mt_2xl]}
                />

                <OrderTextInfo
                  title={_(msg`You'll Receive`)}
                  text={addCommas(Number(5000))}
                  withCurrency={true}
                  canCopyText={false}
                  currency={'NGN'}
                  style={[a.mt_2xl]}
                />

                <View
                  style={[
                    a.flex_row,
                    a.justify_between,
                    a.align_center,
                    a.mt_2xl,
                  ]}>
                  <Text style={[a.font_normal, a.text_md]}>
                    <Trans>Date</Trans>
                  </Text>
                  <FormattedDate createdAt={null} />
                </View>
                <View
                  style={[
                    a.flex_row,
                    a.gap_2xs,
                    a.align_center,
                    a.justify_center,
                    a.my_xl,
                  ]}>
                  <Text>
                    {'NGN'} {addCommas(Number(1000))}
                  </Text>
                  <Text>
                    <Trans>has been deposited into your wallet</Trans>
                  </Text>
                </View>

                {/* <View
                style={[
                  a.mt_2xl,
                  a.border_b,
                  a.rounded_xs,
                  a.flex_1,
                  {borderColor: t.palette.contrast_100, borderWidth: 0.6},
                ]}
              /> */}

                <OrderTextInfo
                  title={_(msg`Account Name`)}
                  text={'sendAfrika Ltd'}
                />

                <OrderTextInfo
                  title={_(msg`Account Number`)}
                  text={'8493003030'}
                  style={[a.mt_lg]}
                />
                <OrderTextInfo
                  title={_(msg`Currency`)}
                  text={'NGN'}
                  style={[a.mt_lg]}
                />
                <OrderTextInfo
                  title={_(msg`Bank Name`)}
                  text={'MTN'}
                  style={[a.mt_lg]}
                />
              </View>
            </View>
          </View>
        </Layout.Content>
        <View style={[a.px_lg]}>
          <Button
            color="primary"
            style={[a.mb_2xl]}
            size="large"
            label={_(msg`Sign Up`)}
            onPress={() => {
              // navigation.navigate('OfflineUpdateSenderNameOrderScreen')
              // verifyUser()
              // customerConfirmOrderPaymentModeModalControl.open()
              // openApprovedTimerModal()
            }}>
            <ButtonText>
              <Trans>Pay</Trans>
            </ButtonText>
          </Button>
        </View>
      </Layout.Screen>

      <CustomerConfirmOrderPaymentModeModal
        dialogControl={customerConfirmOrderPaymentModeModalControl}
      />
      <ApprovedCustomerOrderModal
        dialogControl={approvedCustomerOrderModalControl}
      />

      <SingleOrderHistoryCancelOrderModal
        dialogControl={singleOrderHistoryCancelOrderModalControl}
      />
      <SingleOrderHistoryMerchantReleaseFundModal
        dialogControl={singleOrderHistoryMerchantReleaseFundModalControl}
      />

      <TimerModal userType={userType} dialogControl={timerModalControl} />
    </>
  )
}
