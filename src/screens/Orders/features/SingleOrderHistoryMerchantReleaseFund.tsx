import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {usePinLock} from '#/components/pin/usePinLock'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {orderReleaseFund} from '#/services/order.services'
import {addCommas} from '#/utils/addCommas'

export default function SingleOrderHistoryMerchantReleaseFund({
  route,
}: NativeStackScreenProps<
  CommonNavigatorParams,
  'SingleOrderHistoryMerchantReleaseFundScreen'
>) {
  const {singleOrderData, id, refetchSingleOrder} = route.params
  const navigation = useNavigation<NavigationProp>()
  const queryClient = useQueryClient()
  const {_} = useLingui()
  const t = useTheme()
  const {showPinLock} = usePinLock()

  // ? RELEASE FUND ORDER
  const {mutate: mutateReleaseFund, isPending: isLoadingReleaseFund} =
    useMutation({
      mutationFn: (value: {id: string; pins: string}) =>
        orderReleaseFund(value),
      onSuccess: async () => {
        queryClient.invalidateQueries({
          queryKey: [ACCOUNT_BALANCES],
        })
        await refetchSingleOrder()
        navigation.goBack()
      },
      onError: () => {},
    })

  async function verifyUser() {
    const pin = await showPinLock()
    if (pin) {
      mutateReleaseFund({
        id,
        pins: pin,
      })
    } else {
      return
    }
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Release Funds</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_lg, a.mt_2xl]}>
          <View>
            <Text style={[a.font_bold, a.text_lg, a.text_center, a.underline]}>
              <Trans>Release Funds</Trans>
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
                  <Text
                    style={[
                      a.text_md,
                      a.font_bold,
                      {color: t.palette.primary_600},
                    ]}>
                    {singleOrderData?.customerCurrency}{' '}
                    {addCommas(
                      Number(
                        singleOrderData?.amountToBePaidByCustomer
                          ?.$numberDecimal,
                      ),
                    )}
                  </Text>{' '}
                  <Trans>has been deposited into</Trans>{' '}
                  <Text
                    style={[
                      a.text_md,
                      a.font_bold,
                      {color: t.palette.primary_600},
                    ]}>
                    {singleOrderData?.currencyPair?.paymentDetails?.accountName}{' '}
                    ({singleOrderData?.currencyPair?.paymentDetails?.bankName})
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
                  <Trans>
                    Make sure to verify the sender's or customer's name
                  </Trans>
                  <Text
                    style={[
                      a.text_md,
                      a.font_bold,
                      {color: t.palette.primary_600},
                    ]}>
                    {' '}
                    {singleOrderData?.senderName ||
                      `${singleOrderData?.user?.firstName} ${singleOrderData?.user?.lastName}`}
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

            <View style={[a.mt_5xl, a.align_center, a.gap_md]}>
              <Button
                style={[a.w_full, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={isLoadingReleaseFund}
                onPress={verifyUser}>
                <ButtonText>
                  <Trans>Proceed</Trans>
                </ButtonText>
                {isLoadingReleaseFund && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
