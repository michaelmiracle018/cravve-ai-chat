import {useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {roundToUp} from 'round-to'

import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {usePinLock} from '#/components/pin/usePinLock'
import Timer from '#/components/Timer/Timer'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {FETCH_SINGLE_ORDER} from '#/query-data/querykeys'
import {confirmOrderPayment} from '#/services/order.services'
import {type Orederprops} from '#/types'
import {addCommas} from '#/utils/addCommas'
import {
  useOrderHistorySelector,
  useOrderHistorySelectorControl,
} from './context/orderHistoryContext'
import OrderTextInfo from './features/OrderTextInfo'

export default function OfflinePayment({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'OfflinePaymentScreen'>) {
  const {singleOrderData, id, refetchSingleOrder} = route.params
  const {setSelectPaymentSource} = useOrderHistorySelectorControl()
  const {selectPaymentSource} = useOrderHistorySelector()
  const [updatedData, setUpdatedData] = useState<Orederprops | null>(null)
  const queryClient = useQueryClient()
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const {showPinLock} = usePinLock()

  // ? CONFIRM ORDER
  const {
    mutate: mutateConfirmOrderPayment,
    isPending: isLoadingConfirmOrderPayment,
  } = useMutation({
    mutationFn: (value: {
      paymentSource: string
      orderId: string
      pins: string
    }) => confirmOrderPayment(value),
    onSuccess: () => {
      setSelectPaymentSource('')
      queryClient.invalidateQueries({
        queryKey: [FETCH_SINGLE_ORDER, id],
      })
      refetchSingleOrder()
      navigation.goBack()
    },
    onError: () => {
      queryClient.invalidateQueries({
        queryKey: [FETCH_SINGLE_ORDER, id],
      })
      setSelectPaymentSource('')
      navigation.goBack()
    },
  })

  async function verifyUser() {
    const pin = await showPinLock()
    if (pin) {
      mutateConfirmOrderPayment({
        orderId: id,
        paymentSource: selectPaymentSource,
        pins: pin,
      })
    } else {
      return
    }
  }

  function handleOfflineUpdateSenderNameOrderModal() {
    navigation.navigate('OfflineUpdateSenderNameOrderScreen', {
      setUpdatedData,
      id,
    })
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton
          onPress={() => {
            setSelectPaymentSource('')
            navigation.goBack()
          }}
        />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Offline Payment</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_lg]}>
          <Text
            style={[
              a.text_lg,
              a.font_medium,
              a.mt_md,
              a.text_center,
              a.underline,
            ]}>
            <Trans>Instructions On How To Pay</Trans>
          </Text>
          <View>
            {singleOrderData?.status === 'APPROVED' && (
              <View style={[a.justify_end, a.align_end]}>
                <Timer
                  timeStamp={singleOrderData?.approvedAt}
                  timeToStop={10}
                />
              </View>
            )}
          </View>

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
                <Trans>You are to pay</Trans>{' '}
                <Text style={[a.font_bold, {color: t.palette.primary_600}]}>
                  {singleOrderData?.customerCurrency}{' '}
                  {addCommas(
                    roundToUp(
                      Number(
                        singleOrderData?.amountToBePaidByCustomer
                          ?.$numberDecimal,
                      ),
                      2,
                    ),
                  )}
                </Text>{' '}
                <Trans>to the details below</Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  Please pay the exact amount as to ensure successful exchange.
                </Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>Click</Trans>{' '}
                <Text
                  style={[
                    a.text_md,
                    a.font_bold,
                    {color: t.palette.primary_600},
                  ]}>
                  <Trans>I have paid</Trans>{' '}
                </Text>
                <Text style={[a.text_md]}>after payment is made.</Text>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  Make sure the senders account holder matches the name{' '}
                </Trans>{' '}
                <Text
                  style={[
                    {color: t.palette.primary_600},
                    a.text_md,
                    a.font_bold,
                  ]}>
                  {' '}
                  {updatedData?.senderName
                    ? updatedData?.senderName
                    : singleOrderData?.senderName
                      ? singleOrderData?.senderName
                      : `${singleOrderData?.user?.firstName} ${singleOrderData?.user?.lastName}`}
                </Text>{' '}
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>Payment is to be completed within</Trans>{' '}
                <Text style={[a.text_md]}>
                  <Trans>10 minutes</Trans>
                </Text>{' '}
                <Trans>of placing an order</Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  Send the money to the account details you see below.
                </Trans>
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_sm}>
              <Text style={[a.text_md]}>
                <Trans>
                  To update sender's name so as to match the actual account name
                  you use when sending the money click{' '}
                </Trans>{' '}
                <Text
                  style={[
                    {color: t.palette.primary_600},
                    a.text_md,
                    a.font_bold,
                  ]}>
                  <Trans>Update sender's name</Trans>
                </Text>{' '}
                <Trans>button.</Trans>
              </Text>
            </UserNote>
          </View>
          <View>
            <Text style={[a.font_bold, a.mt_md, a.text_center]}>
              <Trans>Merchant Account Information</Trans>
            </Text>

            <OrderTextInfo
              title={_(msg`Account Name`)}
              text={singleOrderData?.currencyPair?.paymentDetails?.accountName}
              withCurrency={false}
            />
            <OrderTextInfo
              title={_(msg`Account Number`)}
              text={
                singleOrderData?.currencyPair?.paymentDetails?.accountNumber
              }
              withCurrency={false}
              canCopyText={true}
            />
            <OrderTextInfo
              title={_(msg`Currency`)}
              text={singleOrderData?.currencyPair?.paymentDetails?.currency}
              withCurrency={false}
            />
            <OrderTextInfo
              title={_(msg`Bank Name`)}
              text={singleOrderData?.currencyPair?.paymentDetails?.bankName}
              withCurrency={false}
            />
          </View>
          <View>
            <View style={[a.mt_2xl]}>
              {!isLoadingConfirmOrderPayment && (
                <Button
                  style={[a.mt_2xl]}
                  label="Login"
                  color="primary_subtle"
                  size="large"
                  disabled={isLoadingConfirmOrderPayment}
                  onPress={handleOfflineUpdateSenderNameOrderModal}>
                  <ButtonText>
                    <Trans>Update sender's name</Trans>
                  </ButtonText>
                </Button>
              )}
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={isLoadingConfirmOrderPayment}
                onPress={verifyUser}>
                <ButtonText>
                  <Trans>I have paid</Trans>
                </ButtonText>
              </Button>
            </View>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
