/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useEffect, useState} from 'react'
import {View} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useFocusEffect, useNavigation} from '@react-navigation/native'
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm, useWatch} from 'react-hook-form'

import useDebounce from '#/lib/hooks/useDebounce'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {Divider} from '#/components/Divider'
import * as TextField from '#/components/forms/TextField'
import * as Toggle from '#/components/forms/Toggle'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import QuoteSuccessMagicModal from '#/components/magicModal/QuoteSuccessMagicModal'
import {Skeleton} from '#/components/Skeleton'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {FontAwesome5} from '#/constants/icons'
import {
  CURRENCY_PAIR_RATE,
  FETCHALLMARKETS,
  GET_ALL_ADVERTS,
} from '#/query-data/querykeys'
import {
  serviceCreateCurrencyPair,
  serviceCurrencyPairRate,
} from '#/services/currencyPair.services'
import {addCommas} from '#/utils/addCommas'
import {
  decimalStringToNumber,
  handleNumberInputWithoutCommas,
} from '#/utils/formatAmount'
import {validateAndFixNumbers} from '#/utils/validateAndFixNumbers'
import {useQuoteSelector} from './context/quoteTabContext'
import QuoteTabs from './features/QuoteTabs'

export interface CreateQuoteProps {
  firstRate: string
  secondRate: string
  firstAmountRange: string
  secondAmountRange: string
  amountRangeCurrency: any
  paymentMethod: string
  automaticTradeConsented: boolean
  automaticApprovalConsented: boolean
}

export default function CreateQuote() {
  const t = useTheme()
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const [isCheckedAutomaticApproval, setIsCheckedAutomaticApproval] =
    useState(false)
  const [isCheckedAutomaticTrade, setIsCheckedAutomaticTrade] = useState(false)

  const {quoteTargetCurrency, quoteTradingCurrency} = useQuoteSelector()
  const targetCurrency = quoteTargetCurrency?.value
  const tradingCurrency = quoteTradingCurrency?.value
  const queryClient = useQueryClient()
  const [rateCurrencies, setRateCurrencies] = useState<{
    rateTradingCurrency: string | undefined
    rateTargetCurrency: string | undefined
  }>({
    rateTradingCurrency: tradingCurrency,
    rateTargetCurrency: targetCurrency,
  })

  const showCreateQuoteMagicModal = async () => {
    magicModal.show(
      () => (
        <QuoteSuccessMagicModal title={_(msg`Quote created successfully`)} />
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

  const {
    control,
    reset,
    handleSubmit: handleSubmitAdvert,
    setValue,
    setError,
    clearErrors,
    formState: {errors},
  } = useForm<CreateQuoteProps>({
    defaultValues: {
      firstRate: '1',
      secondRate: '',
      firstAmountRange: '',
      secondAmountRange: '',
      amountRangeCurrency: '',
      paymentMethod: '',
      automaticTradeConsented: false,
      automaticApprovalConsented: false,
    },
  })
  const watchFirstRate = useWatch({
    control,
    name: 'firstRate',
  })
  const debouncedFirstRate = useDebounce(watchFirstRate, 800)

  const checkNumber = validateAndFixNumbers(debouncedFirstRate)

  const watchFirstAmountRange = useWatch({
    control,
    name: 'firstAmountRange',
  })
  const watchSecondAmountRange = useWatch({
    control,
    name: 'secondAmountRange',
  })
  const watchSecondRate = useWatch({
    control,
    name: 'secondRate',
  })
  const watchAmountRangeCurrency = useWatch({
    control,
    name: 'amountRangeCurrency',
  })

  // * SUBMIT FORM VALUES
  const {mutate, isPending} = useMutation({
    mutationFn: value => serviceCreateCurrencyPair(value),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GET_ALL_ADVERTS],
      })
      queryClient.invalidateQueries({
        queryKey: [FETCHALLMARKETS],
      })
      showCreateQuoteMagicModal()
      reset()
    },
    onError: () => {},
  })

  // ? FETCH CURRENCY PAIR RATE
  const {
    isLoading: isLoadingNewRate,
    data: newCurrencyRate,
    refetch: refetchCurrencyRate,
  } = useQuery({
    queryKey: [
      CURRENCY_PAIR_RATE,
      rateCurrencies?.rateTradingCurrency,
      debouncedFirstRate,
      rateCurrencies?.rateTargetCurrency,
      checkNumber,
    ],
    queryFn: () =>
      serviceCurrencyPairRate({
        tradingCurrency: rateCurrencies?.rateTradingCurrency,
        debouncedFirstRate,
        targetCurrency: rateCurrencies?.rateTargetCurrency,
      }),
    enabled:
      !!debouncedFirstRate &&
      !!rateCurrencies?.rateTradingCurrency &&
      !!rateCurrencies?.rateTargetCurrency &&
      !!checkNumber,
  })

  useEffect(() => {
    if (newCurrencyRate) {
      setValue('secondRate', String(newCurrencyRate?.targetCurrencyRate), {
        shouldValidate: true,
      })
    }
  }, [])

  useEffect(() => {
    if (!checkNumber) {
      setError('firstRate', {
        type: 'manual',
        message: _(msg`Please enter a valid number`),
      })
    } else {
      clearErrors('firstRate')
    }
  }, [checkNumber])

  // * RESET INPUT
  useFocusEffect(
    useCallback(() => {
      const unsubscribe = () => {
        setValue('amountRangeCurrency', '', {shouldValidate: true})
      }
      return () => unsubscribe()
    }, [tradingCurrency, targetCurrency]),
  )
  useFocusEffect(
    useCallback(() => {
      const unsubscribe = () => {
        setValue('paymentMethod', '', {shouldValidate: true})
      }
      return () => unsubscribe()
    }, [tradingCurrency, targetCurrency]),
  )

  const onSubmit = async (value: CreateQuoteProps) => {
    if (
      Number(watchSecondRate) > newCurrencyRate?.endRange ||
      Number(watchSecondRate) < newCurrencyRate?.startRange
    ) {
      const toastMsg = _(msg`Price should be between`)
      setError('secondRate', {
        type: 'manual',
        message: `${toastMsg} ${newCurrencyRate?.startRange} - ${newCurrencyRate?.endRange}`,
      })
      return
    }

    if (watchAmountRangeCurrency === 'NGN') {
      if (Number(watchFirstAmountRange) < 1000) {
        setError('firstAmountRange', {
          type: 'manual',
          message: _(msg`Amount should be 1000 or more (NGN)`),
        })
        return
      }
    }

    if (watchAmountRangeCurrency === 'GHS') {
      if (Number(watchFirstAmountRange) < 10) {
        setError('firstAmountRange', {
          type: 'manual',
          message: _(msg`Amount should be 10 or more (GHS)`),
        })
        return
      }
    }

    if (
      Number(watchFirstAmountRange) >= Number(watchSecondAmountRange) &&
      watchFirstAmountRange
    ) {
      setError('secondAmountRange', {
        type: 'manual',
        message: _(
          msg`Amount range end should be greater than amount range start`,
        ),
      })
      toast.show(
        _(msg`Amount range end should be greater than amount range start`),
        {type: 'warning'},
      )
      return
    }
    const firstRateNumber = validateAndFixNumbers(watchFirstRate)
    const secondRateNumber = validateAndFixNumbers(watchSecondRate)
    const firstAmountRangeNumber = validateAndFixNumbers(watchFirstAmountRange)
    const secondAmountRangeNumber = validateAndFixNumbers(
      watchSecondAmountRange,
    )

    if (!firstRateNumber) {
      setError('firstRate', {
        type: 'manual',
        message: _(msg`Field should be a number`),
      })
      return
    }
    if (!secondRateNumber) {
      setError('secondRate', {
        type: 'manual',
        message: _(msg`Field should be a number`),
      })
      return
    }

    if (!firstAmountRangeNumber) {
      setError('firstAmountRange', {
        type: 'manual',
        message: _(msg`Field should be a number`),
      })
      return
    }

    if (!secondAmountRangeNumber) {
      setError('secondAmountRange', {
        type: 'manual',
        message: _(msg`Field should be a number`),
      })
      return
    }

    if (
      tradingCurrency === targetCurrency ||
      targetCurrency === tradingCurrency
    ) {
      toast.show(
        _(
          msg`Cannot use the same currency, please ensure currency selected are not the same.`,
        ),
        {type: 'error'},
      )
      return
    }
    if (!value.automaticTradeConsented) {
      toast.api.dismiss()
      const toastMsg = _(
        msg`Kindly toggle the switch to consent to automated trading.`,
      )
      toast.show(`${toastMsg}`, {type: 'error'})
      return
    }
    if (!value.automaticApprovalConsented) {
      toast.api.dismiss()
      const toastMsg = _(
        msg`Kindly toggle the switch to consent to automatic approval.`,
      )
      toast.show(`${toastMsg}`, {type: 'error'})
      return
    }

    const data = {
      currencyPair: {
        tradingCurrency,
        targetCurrency,
      },
      rate: {
        tradingCurrencyRate: decimalStringToNumber(value.firstRate),
        targetCurrencyRate: decimalStringToNumber(value.secondRate),
      },
      currencyRateDisplay: {
        targetRateCurrency: rateCurrencies.rateTargetCurrency,
        tradingRateCurrency: rateCurrencies.rateTradingCurrency,
      },
      tradingAmountRange: {
        min: decimalStringToNumber(value.firstAmountRange),
        max: decimalStringToNumber(value.secondAmountRange),
      },
      automaticTradeConsented: value.automaticTradeConsented,
      automaticApprovalConsented: value.automaticApprovalConsented,
    } as any

    mutate(data)
  }

  useEffect(() => {
    setRateCurrencies(prev => {
      if (
        prev.rateTargetCurrency === targetCurrency &&
        prev.rateTradingCurrency === tradingCurrency
      ) {
        return prev // No change
      }
      return {
        rateTargetCurrency: targetCurrency,
        rateTradingCurrency: tradingCurrency,
      }
    })
  }, [tradingCurrency, targetCurrency])

  const switchRatesCurrencies = useCallback(() => {
    setRateCurrencies(prev => ({
      rateTradingCurrency: prev.rateTargetCurrency,
      rateTargetCurrency: prev.rateTradingCurrency,
    }))
  }, [])

  const onPressBack = () => {
    navigation.goBack()
  }

  useRefreshOnFocus(refetchCurrencyRate)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <BackButtonHeader
        title={_(msg`Create Quote`)}
        style={[a.px_md]}
        onPressBack={onPressBack}
      />
      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="create quote"
          behavior="padding"
          style={a.flex_1}>
          <View style={[a.px_md, a.mt_4xl]}>
            <View>
              <QuoteTabs />
            </View>
            {/* ============= RATE ======================= */}
            <View style={[a.mt_4xl]}>
              <TextField.LabelText nativeID="firstRate">
                <Trans>Rate</Trans>
              </TextField.LabelText>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.rounded_sm,
                  a.pr_md,
                  {backgroundColor: t.palette.contrast_25},
                ]}>
                <View style={[a.flex_1]}>
                  <TextField.Root>
                    <Controller
                      control={control}
                      name="firstRate"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="amount"
                            style={[a.text_lg, a.px_0, a.mx_0]}
                            placeholder={_(msg`Enter amount`)}
                            label={_(msg`Enter amount`)}
                            autoCapitalize="none"
                            autoComplete="off"
                            keyboardType="numeric"
                            returnKeyType="default"
                            onBlur={onBlur}
                            onChangeText={text => {
                              onChange(
                                handleNumberInputWithoutCommas(
                                  value ?? '',
                                  text.trim(),
                                  3,
                                ),
                              )
                            }}
                            value={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>
                    {rateCurrencies?.rateTradingCurrency}
                  </Text>
                </View>
              </View>
              {errors?.firstRate?.ref?.name === 'firstRate' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_left,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.firstRate?.message || 'Validation error'}
                </Text>
              )}
            </View>
            <View style={[a.justify_center, a.align_center, a.my_md]}>
              <Button
                style={[
                  {backgroundColor: t.palette.primary_600},
                  a.rounded_full,
                ]}
                disabled={isLoadingNewRate}
                size="large"
                color="secondary"
                label={_(msg`create quote tabs`)}
                shape="square"
                onPress={switchRatesCurrencies}>
                <FontAwesome5
                  name="exchange-alt"
                  size={23}
                  style={[
                    {color: t.palette.white, transform: [{rotate: '90deg'}]},
                  ]}
                />
              </Button>
            </View>
            <View>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.rounded_sm,
                  a.pr_md,
                  {backgroundColor: t.palette.contrast_25},
                ]}>
                <View style={[a.flex_1]}>
                  <TextField.Root>
                    <Controller
                      control={control}
                      name="secondRate"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="amount"
                            style={[a.text_lg, a.px_0, a.mx_0]}
                            placeholder={_(msg`Enter amount`)}
                            label={_(msg`Enter amount`)}
                            autoCapitalize="none"
                            autoComplete="off"
                            keyboardType="numeric"
                            returnKeyType="default"
                            onBlur={onBlur}
                            onChangeText={text => {
                              onChange(
                                handleNumberInputWithoutCommas(
                                  value ?? '',
                                  text.trim(),
                                  3,
                                ),
                              )
                            }}
                            value={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>
                    {rateCurrencies.rateTargetCurrency}
                  </Text>
                </View>
              </View>
              {errors?.secondRate?.ref?.name === 'secondRate' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_left,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.secondRate?.message}
                </Text>
              )}
              <View style={[a.flex_row, a.align_center, a.gap_xs, a.mt_xs]}>
                <Text style={[a.text_xs]}>
                  <Trans>Price range:</Trans>
                </Text>
                {isLoadingNewRate ? (
                  <Skeleton style={[{width: 70, height: 13}]} />
                ) : (
                  <View style={[a.flex_row, a.gap_xs]}>
                    <Text style={[a.text_xs]}>
                      {rateCurrencies?.rateTargetCurrency}
                    </Text>
                    <Text style={[a.text_xs]}>
                      {newCurrencyRate
                        ? addCommas(newCurrencyRate?.startRange)
                        : '00'}
                    </Text>
                  </View>
                )}

                <Text style={[a.text_xs]}>to</Text>
                {isLoadingNewRate ? (
                  <Skeleton style={[{width: 70, height: 13}]} />
                ) : (
                  <View style={[a.flex_row, a.gap_xs]}>
                    <Text style={[a.text_xs]}>
                      {rateCurrencies?.rateTargetCurrency}
                    </Text>
                    <Text style={[a.text_xs]}>
                      {newCurrencyRate
                        ? addCommas(newCurrencyRate?.endRange)
                        : '00'}
                    </Text>
                  </View>
                )}
              </View>
            </View>

            <View
              style={[
                a.my_xl,
                a.border_b,
                a.rounded_xs,
                a.flex_1,
                {borderColor: t.palette.contrast_25, borderWidth: 2},
              ]}
            />

            <View style={[a.mt_0]}>
              <TextField.LabelText nativeID="firstAmountRange">
                <Trans>Amount Range Start</Trans>
              </TextField.LabelText>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.rounded_sm,
                  a.pr_md,
                  {backgroundColor: t.palette.contrast_25},
                ]}>
                <View style={[a.flex_1]}>
                  <TextField.Root>
                    <Controller
                      control={control}
                      name="firstAmountRange"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="amount"
                            style={[a.text_lg, a.px_0, a.mx_0]}
                            placeholder={_(msg`Enter amount`)}
                            label={_(msg`Enter amount`)}
                            autoCapitalize="none"
                            autoComplete="off"
                            keyboardType="numeric"
                            returnKeyType="default"
                            onBlur={onBlur}
                            onChangeText={text => {
                              onChange(text.trim())
                            }}
                            value={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>
                    {tradingCurrency}
                  </Text>
                </View>
              </View>
              {errors?.firstAmountRange?.ref?.name === 'firstAmountRange' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_left,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.firstAmountRange?.message}
                </Text>
              )}
            </View>

            <Text
              style={[a.font_bold, a.text_xl, a.text_center, a.mt_lg, a.mb_sm]}>
              <Trans>to</Trans>
            </Text>

            <View style={[a.mt_0]}>
              <TextField.LabelText nativeID="secondAmountRange">
                <Trans>Amount Range End</Trans>
              </TextField.LabelText>
              <View
                style={[
                  a.flex_row,
                  a.align_center,
                  a.rounded_sm,
                  a.pr_md,
                  {backgroundColor: t.palette.contrast_25},
                ]}>
                <View style={[a.flex_1]}>
                  <TextField.Root>
                    <Controller
                      control={control}
                      name="secondAmountRange"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="secondAmountRange"
                            style={[a.text_lg, a.px_0, a.mx_0]}
                            placeholder={_(msg`Enter amount`)}
                            label={_(msg`Enter amount`)}
                            autoCapitalize="none"
                            autoComplete="off"
                            keyboardType="numeric"
                            returnKeyType="default"
                            onBlur={onBlur}
                            onChangeText={text => {
                              onChange(text.trim())
                            }}
                            value={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
                <View>
                  <Text style={[a.font_bold, a.text_lg]}>
                    {tradingCurrency}
                  </Text>
                </View>
              </View>
              {errors?.secondAmountRange?.ref?.name === 'secondAmountRange' && (
                <Text
                  style={[
                    a.text_sm,
                    a.mt_xs,
                    a.text_left,
                    {color: t.palette.negative_500},
                  ]}>
                  {errors?.secondAmountRange?.message}
                </Text>
              )}
            </View>

            <View
              style={[
                a.mt_3xl,
                t.atoms.bg_contrast_25,
                a.py_md,
                a.px_sm,
                a.rounded_sm,
              ]}>
              <View style={[a.mb_md]}>
                <Toggle.Item
                  style={[a.justify_between, a.align_center]}
                  name="Automated Quote"
                  value={isCheckedAutomaticApproval}
                  onChange={() => {
                    setIsCheckedAutomaticApproval(!isCheckedAutomaticApproval)
                    setValue(
                      'automaticApprovalConsented',
                      !isCheckedAutomaticApproval,
                      {
                        shouldValidate: false,
                      },
                    )
                  }}
                  label="Click me">
                  <Toggle.LabelText>
                    <Trans>Consent to automatic approval?</Trans>
                  </Toggle.LabelText>
                  <Toggle.Platform />
                </Toggle.Item>
              </View>
              <Divider />
              <View style={[a.mt_md]}>
                <Toggle.Item
                  style={[a.justify_between, a.align_center]}
                  name="Automated Quote"
                  value={isCheckedAutomaticTrade}
                  onChange={() => {
                    setIsCheckedAutomaticTrade(!isCheckedAutomaticTrade)
                    setValue(
                      'automaticTradeConsented',
                      !isCheckedAutomaticTrade,
                      {
                        shouldValidate: false,
                      },
                    )
                  }}
                  label="Click me">
                  <Toggle.LabelText>
                    <Trans>Consent to automatic trading?</Trans>
                  </Toggle.LabelText>
                  <Toggle.Platform />
                </Toggle.Item>
              </View>
            </View>

            <View style={[a.mt_5xl]}>
              <View
                style={[
                  a.border,
                  a.rounded_xs,
                  a.px_xs,
                  a.py_md,
                  {borderColor: t.palette.contrast_25, borderWidth: 1.5},
                ]}>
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
                <UserNote containerStyle={a.mt_xs}>
                  <Text>
                    <Trans>
                      By clicking submit, you agree you have provided the right
                      information.
                    </Trans>
                  </Text>
                </UserNote>
              </View>
            </View>
            <View style={[a.mt_5xl]}>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                disabled={isPending || isLoadingNewRate}
                onPress={handleSubmitAdvert(onSubmit)}>
                <ButtonText>
                  <Trans>Submit</Trans>
                </ButtonText>
                {(isPending || isLoadingNewRate) && (
                  <ButtonIcon icon={Loader} />
                )}
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
