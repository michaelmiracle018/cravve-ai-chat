/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useQuery} from '@tanstack/react-query'

import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import SpecificQuoteDialog from '#/components/dialogs/QuoteDialog/SpecificQuoteDialog'
import FormattedDate from '#/components/FormattedDate'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import NotificationBanner from '#/components/NotificationBanner'
import CountTimer from '#/components/Timer/CountTimer'
import {Text} from '#/components/Typography'
import Colors from '#/constants/Colors'
import {FontAwesome5} from '#/constants/icons'
import {SINGLE_CURRENCY_PAIR} from '#/query-data/querykeys'
import {serviceFetchSingleCurrencyPair} from '#/services/currencyPair.services'
import {addCommas} from '#/utils/addCommas'
import {
  useQuoteSelector,
  useQuoteSelectorControls,
} from './context/quoteTabContext'

export default function SpecificQuote({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'SpecificQuoteScreen'>) {
  const t = useTheme()
  const {_} = useLingui()
  const specificQuoteDialogControl = Dialog.useDialogControl()
  const {setAction} = useQuoteSelectorControls()
  const {action} = useQuoteSelector()
  const {id} = route.params
  const navigation = useNavigation<NavigationProp>()

  const {
    isLoading: isLoadingQuote,
    data: quoteData,
    refetch,
  } = useQuery({
    queryKey: [SINGLE_CURRENCY_PAIR, id],
    queryFn: () => serviceFetchSingleCurrencyPair(id),
    enabled: !!id,
  })

  // * HANDLE EDIT ADVERT
  const handleEditAdvert = async () => {
    navigation.navigate('EditQuoteScreen', {
      tradingCurrency: quoteData?.currencyPair?.tradingCurrency,
      targetCurrency: quoteData?.currencyPair?.targetCurrency,
      id,
      tradingCurrencyRate: quoteData?.rate?.tradingCurrencyRate?.$numberDecimal,
      targetCurrencyRate: quoteData?.rate?.targetCurrencyRate?.$numberDecimal,
      min: quoteData?.tradingAmountRange?.min?.$numberDecimal,
      max: quoteData?.tradingAmountRange?.max?.$numberDecimal,
      tradeType: quoteData?.tradingType,
      bankName: !quoteData?.paymentDetails
        ? ''
        : quoteData?.paymentDetails?.bankName,
      accountNumber: !quoteData?.paymentDetails
        ? ''
        : quoteData?.paymentDetails?.accountNumber,
      payId: !quoteData?.paymentDetails ? '' : quoteData?.paymentDetails?._id,
      amountRangeCurrencyName: quoteData?.amountRangeCurrency,
      currencyRateDisplay: quoteData?.currencyRateDisplay,
    })
  }

  useEffect(() => {
    if (quoteData?.isActive === true) {
      setAction({value: true})
    } else {
      setAction({value: false})
    }
  }, [quoteData?.isActive])

  useRefreshOnFocus(refetch)

  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
        <Layout.Header.Outer>
          <Layout.Header.BackButton />
          <Layout.Header.Content>
            <Layout.Header.TitleText>
              <Trans>Quote Details</Trans>
            </Layout.Header.TitleText>
          </Layout.Header.Content>
          <Layout.Header.Slot />
        </Layout.Header.Outer>
        <Layout.Content keyboardShouldPersistTaps="handled">
          {isLoadingQuote ? (
            <View
              style={[a.flex_1, a.justify_center, a.align_center, a.mt_5xl]}>
              <Loader size="2xl" style={[{color: t.palette.primary_600}]} />
            </View>
          ) : !quoteData ? (
            <View style={[a.justify_center, a.align_center]}>
              <Text style={[a.text_center, a.text_md, a.font_bold, a.mt_xl]}>
                <Trans>No data found</Trans>
              </Text>
            </View>
          ) : (
            <View style={[a.mt_5xl, a.px_md]}>
              <View
                style={[
                  a.flex_row,
                  a.justify_center,
                  a.align_center,
                  a.gap_sm,
                ]}>
                <Text style={[a.text_xl, a.font_bold]}>
                  {quoteData?.currencyPair?.tradingCurrency}
                </Text>
                <FontAwesome5
                  name="exchange-alt"
                  size={23}
                  style={[{color: t.palette.contrast_900}]}
                />
                <Text style={[a.text_xl, a.font_bold]}>
                  {quoteData?.currencyPair?.targetCurrency}
                </Text>
              </View>
              <View
                style={[
                  a.mt_5xl,
                  a.border,
                  a.rounded_sm,

                  {borderColor: t.palette.contrast_25, borderWidth: 1.5},
                ]}>
                {quoteData?.scheduler?.setAutomatedTrade && (
                  <View style={[a.flex_row, a.justify_between, a.align_center]}>
                    <NotificationBanner
                      text={_(msg`Automated Trade`)}
                      bannerContainerStyle={{
                        borderTopLeftRadius: 6,
                      }}
                    />
                    <View>
                      <CountTimer
                        timeStamp={quoteData?.scheduler?.automatedUntil}
                        timerContainerStyle={{
                          borderTopRightRadius: 6,
                          marginTop: -1,
                        }}
                      />
                    </View>
                  </View>
                )}
                <View style={[a.px_xs, a.py_md]}>
                  <View style={[a.flex_row, a.justify_between, a.align_center]}>
                    <View
                      style={[a.flex_row, a.align_center, a.gap_sm, a.mt_sm]}>
                      <Text style={[a.font_bold, a.text_md]}>
                        {quoteData?.currencyRateDisplay?.tradingRateCurrency}
                      </Text>
                      <Text style={[a.font_bold, a.text_md]}>
                        {addCommas(
                          Number(
                            quoteData?.rate?.tradingCurrencyRate
                              ?.$numberDecimal,
                          ),
                        )}
                      </Text>
                      <Text style={[a.font_bold, a.text_md]}>=</Text>
                      <Text style={[a.font_bold, a.text_md]}>
                        {quoteData?.currencyRateDisplay?.targetRateCurrency}
                      </Text>
                      <Text style={[a.font_bold, a.text_md]}>
                        {addCommas(
                          Number(
                            quoteData?.rate?.targetCurrencyRate?.$numberDecimal,
                          ),
                        )}
                      </Text>
                    </View>
                    <View>
                      <View
                        style={[
                          a.pl_sm,
                          a.pr_sm,
                          a.py_xs,
                          a.rounded_sm,
                          {
                            backgroundColor:
                              action.value === true
                                ? Colors.light_green
                                : t.palette.contrast_400,
                          },
                        ]}>
                        <Text
                          style={[
                            a.text_sm,
                            a.font_bold,
                            {
                              color: t.palette.white,
                            },
                          ]}>
                          {action.value === true ? (
                            <Trans>Enabled</Trans>
                          ) : (
                            <Trans>Disabled</Trans>
                          )}
                        </Text>
                      </View>
                    </View>
                  </View>
                  {/* LIMIT */}
                  <View
                    style={[
                      a.flex_row,
                      a.justify_between,
                      a.align_center,
                      a.mt_xl,
                    ]}>
                    <Text style={[a.font_normal, a.text_md]}>
                      <Trans>Limit</Trans>
                    </Text>
                    <View style={[a.flex_row, a.align_center, a.gap_xs]}>
                      <Text style={[a.font_normal, a.text_md]}>
                        {addCommas(
                          Number(
                            quoteData?.tradingAmountRange?.min?.$numberDecimal,
                          ),
                        )}
                      </Text>
                      <Text style={[a.font_normal, a.text_md]}>-</Text>
                      <Text style={[a.font_normal, a.text_md]}>
                        {addCommas(
                          Number(
                            quoteData?.tradingAmountRange?.max?.$numberDecimal,
                          ),
                        )}
                      </Text>
                      <Text style={[a.font_normal, a.text_md]}>
                        {quoteData?.amountRangeCurrency}
                      </Text>
                    </View>
                  </View>
                  {/* Alternate LIMIT */}

                  <View
                    style={[
                      a.flex_row,
                      a.justify_between,
                      a.align_center,
                      a.mt_xl,
                    ]}>
                    <Text style={[a.font_normal, a.text_md]}>
                      <Trans>Alternate Limit</Trans>
                    </Text>
                    <View style={[a.flex_row, a.align_center, a.gap_xs]}>
                      <Text style={[a.font_normal, a.text_md]}>
                        {addCommas(
                          Number(
                            quoteData?.alternativeAmountRange?.min
                              ?.$numberDecimal,
                          ),
                        )}
                      </Text>
                      <Text style={[a.font_normal, a.text_md]}>-</Text>
                      <Text style={[a.font_normal, a.text_md]}>
                        {addCommas(
                          Number(
                            quoteData?.alternativeAmountRange?.max
                              ?.$numberDecimal,
                          ),
                        )}
                      </Text>
                      <Text style={[a.font_normal, a.text_md]}>
                        {quoteData?.alternativeAmountRangeCurrency}
                      </Text>
                    </View>
                  </View>
                  {/* Created AT */}

                  <View
                    style={[
                      a.flex_row,
                      a.justify_between,
                      a.align_center,
                      a.mt_xl,
                    ]}>
                    <Text style={[a.font_normal, a.text_md]}>
                      <Trans>Created At</Trans>
                    </Text>
                    <FormattedDate createdAt={quoteData?.createdAt} />
                  </View>

                  <View
                    style={[
                      a.flex_row,
                      a.justify_between,
                      a.align_center,
                      a.mt_xl,
                    ]}>
                    <Text style={[a.font_normal, a.text_md]}>
                      <Trans>Account Name</Trans>
                    </Text>
                    <Text style={[a.font_normal, a.text_md]}>
                      {quoteData?.paymentDetails?.accountName}
                    </Text>
                  </View>

                  <View
                    style={[
                      a.flex_row,
                      a.justify_between,
                      a.align_center,
                      a.mt_xl,
                    ]}>
                    <Text style={[a.font_normal, a.text_md]}>
                      <Trans>Account Number</Trans>
                    </Text>
                    <Text style={[a.font_normal, a.text_md]}>
                      {quoteData?.paymentDetails?.accountNumber}
                    </Text>
                  </View>

                  <View
                    style={[
                      a.flex_row,
                      a.justify_between,
                      a.align_center,
                      a.mt_xl,
                    ]}>
                    <Text style={[a.font_normal, a.text_md]}>
                      <Trans>Bank Name</Trans>
                    </Text>
                    <Text style={[a.font_normal, a.text_md]}>
                      {quoteData?.paymentDetails?.bankName}
                    </Text>
                  </View>
                  <View style={[a.justify_end, a.align_end, a.mb_xl]}>
                    <Button
                      style={[
                        a.mt_2xl,
                        {backgroundColor: t.palette.primary_600},
                      ]}
                      label="Login"
                      color="primary"
                      size="small"
                      disabled={false}
                      onPress={() => specificQuoteDialogControl.open()}>
                      <ButtonText style={[a.text_md]}>
                        <Trans>Actions</Trans>
                      </ButtonText>
                    </Button>
                  </View>
                </View>
              </View>
            </View>
          )}
        </Layout.Content>
      </Layout.Screen>

      <SpecificQuoteDialog
        dialogControl={specificQuoteDialogControl}
        id={id}
        handleEditAdvert={handleEditAdvert}
        refetch={refetch}
        scheduler={quoteData?.scheduler}
      />
    </>
  )
}
