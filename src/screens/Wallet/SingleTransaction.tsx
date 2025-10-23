/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback} from 'react'
import {RefreshControl, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useQuery} from '@tanstack/react-query'

import {HITSLOP_30} from '#/lib/constants'
import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import {
  OrderMessageErrorSign,
  OrderMessagePendingSign,
  OrderMessageSuccessSign,
} from '#/components/CustomSign/orderMessageSign'
import FormattedDate from '#/components/FormattedDate'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import NoItemFound from '#/components/NoItemFound'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {FETCH_SPECIFIC_TRANSACTION_HISTORY} from '#/query-data/querykeys'
import {serviceGetSpecificTransactionHistory} from '#/services/transaction.history.services'
import {addCommas} from '#/utils/addCommas'
import ReceiptScreen from './features/ReceiptScreen'
import TransactionHistoryTextInfo from './features/TransactionHistoryTextInfo'

export default function SingleTransaction({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'SingleTransactionScreen'>) {
  const t = useTheme()
  const {_} = useLingui()
  const {id, routeName} = route.params
  const navigation = useNavigation<NavigationProp>()

  // ? FUNCTION TO FETCH Transaction
  const {
    isLoading: isLoadingSingleTransaction,
    data,
    isRefetching: isRefetchingSingletransaction,
    refetch: refetchSingleTransactionHistory,
  } = useQuery({
    queryKey: [FETCH_SPECIFIC_TRANSACTION_HISTORY, id],
    refetchOnMount: true,
    queryFn: () => serviceGetSpecificTransactionHistory({id}),
    enabled: !!id,
  })

  // ? REFRESH TO GET UPDATED ORDER
  async function onRefresh() {
    await refetchSingleTransactionHistory()
  }
  // Optional refresh control
  const refreshControl =
    isRefetchingSingletransaction !== undefined || onRefresh ? (
      <RefreshControl
        key={t.atoms.text.color}
        refreshing={isRefetchingSingletransaction ?? false}
        onRefresh={onRefresh}
        tintColor={t.atoms.text.color}
        titleColor={t.atoms.text.color}
        progressViewOffset={10}
      />
    ) : undefined

  const onPressBack = useCallback(() => {
    if (
      routeName === 'AddFundGHSDataPage' ||
      routeName === 'AddFundXOFPage' ||
      routeName === 'AddFundGHSMoolreOtp' ||
      routeName === 'WithdrawalScreen'
    ) {
      navigation.navigate('HomeScreen')
    } else {
      navigation.goBack()
    }
  }, [navigation])

  useRefreshOnFocus(refetchSingleTransactionHistory)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View
        style={[
          a.px_lg,
          a.flex_row,
          a.justify_between,
          a.align_center,
          a.mb_md,
        ]}>
        <View style={[a.flex_row, a.align_center, a.gap_sm]}>
          <Button
            label={_(msg`Go back`)}
            size="small"
            variant="ghost"
            color="secondary"
            shape="square"
            onPress={onPressBack}
            hitSlop={HITSLOP_30}
            style={[
              {marginLeft: -Layout.BUTTON_VISUAL_ALIGNMENT_OFFSET},
              a.bg_transparent,
            ]}>
            <ButtonIcon icon={ArrowLeft_Stroke2_Corner0_Rounded} size="lg" />
          </Button>

          <Text style={[a.text_md, a.font_heavy, a.leading_tight]}>
            <Trans>Transaction Details</Trans>
          </Text>
        </View>
      </View>
      <Layout.Content
        keyboardShouldPersistTaps="handled"
        refreshControl={refreshControl}>
        {isLoadingSingleTransaction ? (
          <View style={[a.flex_1, a.justify_center, a.align_center, a.mt_5xl]}>
            <Loader size="2xl" style={[{color: t.palette.primary_600}]} />
          </View>
        ) : !data ? (
          <View style={[a.justify_center, a.align_center]}>
            <NoItemFound text={_(msg`No Data Found`)} />
          </View>
        ) : (
          <View style={[a.px_lg, a.mt_3xl]}>
            <View
              style={[a.flex_row, a.justify_center, a.align_center, a.gap_sm]}>
              <View>
                {data?.status === 'PROCESSING' ? (
                  <OrderMessagePendingSign />
                ) : data?.status === 'FAILED' ? (
                  <OrderMessageErrorSign />
                ) : (
                  data?.status === 'SUCCESS' && <OrderMessageSuccessSign />
                )}
              </View>
              <View>
                <Text
                  style={[
                    a.font_medium,
                    a.text_md,
                    {
                      color:
                        data?.status === 'PROCESSING'
                          ? Colors.warning
                          : data?.status === 'FAILED'
                            ? Colors.danger
                            : data?.status === 'SUCCESS'
                              ? Colors.light_green
                              : undefined,
                    },
                  ]}>
                  {data?.status === 'PROCESSING'
                    ? _(msg`PROCESSING`)
                    : data?.status === 'FAILED'
                      ? _(msg`FAILED`)
                      : data?.status === 'SUCCESS'
                        ? _(msg`SUCCESS`)
                        : null}
                </Text>
              </View>
            </View>
            <View style={[a.mt_md]}>
              <Text style={[a.text_center, a.font_bold, a.text_xl, a.italic]}>
                {data?.currency} {addCommas(Number(data?.amount))}
              </Text>
            </View>
            <View style={[a.mt_lg]}>
              <View
                style={[
                  a.border,
                  a.rounded_sm,
                  a.px_xs,
                  a.py_md,
                  {borderColor: t.palette.contrast_25, borderWidth: 1.5},
                ]}>
                <TransactionHistoryTextInfo
                  title={_(msg`Transaction ID`)}
                  text={data?.transactionId}
                  withCurrency={false}
                  canCopyText={true}
                  style={[a.mt_sm]}
                />

                <TransactionHistoryTextInfo
                  title={_(msg`Transaction Type`)}
                  text={data?.transactionType}
                  withCurrency={false}
                  style={[a.mt_2xl]}
                />
                <TransactionHistoryTextInfo
                  title={_(msg`Amount`)}
                  text={addCommas(Number(data?.amount))}
                  withCurrency={true}
                  currency={data?.currency}
                  style={[a.mt_2xl]}
                />
                <TransactionHistoryTextInfo
                  title={_(msg`Additional Charges`)}
                  text={addCommas(Number(data?.additionalCharges))}
                  withCurrency={true}
                  currency={data?.currency}
                  style={[a.mt_2xl]}
                />
                <TransactionHistoryTextInfo
                  title={_(msg`Total Amount`)}
                  text={addCommas(Number(data?.totalAmount))}
                  withCurrency={true}
                  canCopyText={false}
                  currency={data?.currency}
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
                  <FormattedDate createdAt={data?.createdAt} />
                </View>

                {data?.paymentDetails && (
                  <>
                    <View
                      style={[
                        a.mt_2xl,
                        a.border_b,
                        a.rounded_xs,
                        a.flex_1,
                        {borderColor: t.palette.contrast_100, borderWidth: 0.6},
                      ]}
                    />

                    <TransactionHistoryTextInfo
                      title={_(msg`Account Name`)}
                      text={data?.paymentDetails?.accountName}
                    />

                    <TransactionHistoryTextInfo
                      title={_(msg`Account Number`)}
                      text={data?.paymentDetails?.accountNumber}
                      style={[a.mt_lg]}
                    />
                    <TransactionHistoryTextInfo
                      title={_(msg`Currency`)}
                      text={data?.currency}
                      style={[a.mt_lg]}
                    />
                    <TransactionHistoryTextInfo
                      title={_(msg`Bank Name`)}
                      text={data?.paymentDetails?.bankName}
                      style={[a.mt_lg]}
                    />
                  </>
                )}
              </View>
            </View>

            {data?.status === 'SUCCESS' &&
              data?.transactionType === 'DEBIT' && <ReceiptScreen id={id} />}
          </View>
        )}
      </Layout.Content>
    </Layout.Screen>
  )
}
