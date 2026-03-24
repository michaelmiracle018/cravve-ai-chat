import {useMemo, useRef, useState} from 'react'
import {View} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {Image} from 'expo-image'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm, useWatch} from 'react-hook-form'

import {HITSLOP_10} from '#/lib/constants'
import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {windowWidth} from '#/platform/detection'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import CustomTextInput from '#/components/CustomTextInput'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {PlusLarge_Stroke2_Corner0_Rounded} from '#/components/icons/Plus'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {TimesLarge_Stroke2_Corner0_Rounded as X} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import Line from '#/components/Line'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import BackAddFundBankMagicModal from '#/components/magicModal/BackAddFundBankMagicModal'
import {usePinLock} from '#/components/pin/usePinLock'
import {ScreenTransition} from '#/components/ScreenTransition'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {Assets_Images} from '#/constants/images'
import {
  FETCH_ALL_TRANSACTION_HISTORY,
  WITHDRAWAL_PAYMENT_DETAILS,
} from '#/query-data/querykeys'
import {
  serviceCalculateCharges,
  serviceWithdrawal,
} from '#/services/accounts.balance.services'
import {serviceExactMatchFilterPaymentDetails} from '#/services/payment.services'
import {type withdrawalInfoProps} from '#/types'
import {addCommas} from '#/utils/addCommas'
import {
  formatOriginalAmount,
  formatOriginalAmountBeforeSubmit,
} from '#/utils/decimalUtils'
import {
  handleNumberInput,
  handleNumberInputWithNoDecimal,
} from '#/utils/formatAmount'
import OrderTextInfo from '../Orders/features/OrderTextInfo'

interface WithdrawalProps {
  amount?: string
  paymentMethod: string
}
export default function WithdrawalScreen({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'WithdrawalScreen'>) {
  const {currencyName, amount, walletId, name, roundFlagURL} = route.params
  const navigation = useNavigation<NavigationProp>()
  const [switchPage, setSwitchPage] = useState(false)
  const queryClient = useQueryClient()
  const t = useTheme()
  const {_} = useLingui()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)
  const {showPinLock} = usePinLock()

  const showBackAddFundBankMagicModal = async () => {
    magicModal.show(() => <BackAddFundBankMagicModal />, {
      onBackButtonPress: () => {},
      onBackdropPress: () => {},
      swipeDirection: undefined,
      style: {
        padding: 8,
      },
    })
  }

  const {
    control,
    reset,
    handleSubmit,
    setError,
    resetField,
    formState: {errors},
  } = useForm<WithdrawalProps>({
    defaultValues: {
      amount: '',
      paymentMethod: '',
    },
  })

  const watchAmount = useWatch({
    control,
    name: 'amount',
  })

  const watchPaymentMethod = useWatch({
    control,
    name: 'paymentMethod',
  })
  const showClear = watchAmount && watchAmount.length > 0

  // * SUBMIT FORM VALUES
  const {mutate, isPending: isSubmittingValues} = useMutation({
    mutationFn: (value: withdrawalInfoProps) => serviceWithdrawal(value),
    onSuccess: response => {
      queryClient.invalidateQueries({
        queryKey: [FETCH_ALL_TRANSACTION_HISTORY],
      })
      reset()
      navigation.navigate('SingleTransactionScreen', {
        id: response?._id,
        routeName: 'WithdrawalScreen',
      })
    },
    onError: () => {
      setSwitchPage(false)
    },
  })

  const {
    mutate: mutateCalculatedCharges,
    isPending: isCalculatingCharges,
    data: newCalculatedCharges,
  } = useMutation({
    mutationFn: value => serviceCalculateCharges(value as any),
    onSuccess: async () => {
      setSwitchPage(true)
    },

    onError: () => {},
  })

  const {
    isLoading: isFetchingPayment,
    data: getPaymentDetails,
    refetch: refetchPayment,
  } = useQuery({
    queryKey: [WITHDRAWAL_PAYMENT_DETAILS, currencyName],
    queryFn: () => serviceExactMatchFilterPaymentDetails(currencyName),
    enabled: !!currencyName,
  })

  // * SET PAYMENT DETAILS DATA
  const newPaymentFilteredData = useMemo(() => {
    if (Array.isArray(getPaymentDetails)) {
      return getPaymentDetails.map(item => ({
        label: `${item?.accountName} (${item?.accountNumber})`,
        value: item?._id,
      }))
    }
    return []
  }, [getPaymentDetails])

  const onSubmit = async (value: WithdrawalProps) => {
    const validAmount = formatOriginalAmountBeforeSubmit(String(value.amount))
    const realAmount = addCommas(formatOriginalAmount(Number(amount)))

    if (Number(amount) <= 0) {
      toast.show(_(msg`Your wallet is empty`), {type: 'error'})
      return
    }

    if (!watchPaymentMethod && !newPaymentFilteredData.length) {
      setError('paymentMethod', {
        type: 'manual',
        message: _(msg`Create a payment method`),
      })
      return
    }

    if (currencyName === 'NGN') {
      if (Number(validAmount) < 1000) {
        setError('amount', {
          type: 'manual',
          message: _(
            msg`Enter an amount greater than or equal to 1000 NGN to proceed`,
          ),
        })
        return
      }
    }
    if (currencyName === 'XOF') {
      if (Number(validAmount) < 2000) {
        setError('amount', {
          type: 'manual',
          message: _(
            msg`Enter an amount greater than or equal to 2000 XOF to proceed`,
          ),
        })
        return
      }
    }
    if (currencyName === 'GHS') {
      if (Number(validAmount) < 10) {
        setError('amount', {
          type: 'manual',
          message: _(
            msg`Enter an amount greater than or equal to 10 GHS to proceed`,
          ),
        })
        return
      }
    }

    if (Number(validAmount) === Number(amount)) {
      const toastMsg = _(msg`Enter an amount less than`)
      toast.show(
        _(msg`can not withdraw all amount as charges will be applied.`),
        {type: 'warning'},
      )
      setError('amount', {
        type: 'manual',
        message: `${toastMsg} ${realAmount}`,
      })
      return
    }

    if (Number(validAmount) > Number(amount)) {
      const toastMsg = _(msg`Can not withdraw an amount greater than`)
      toast.show(`${toastMsg} ${realAmount}`, {type: 'warning'})
      setError('amount', {
        type: 'manual',
        message: `${toastMsg} ${realAmount}`,
      })
      return
    }

    const data = {
      amount: validAmount,
      paymentId: value.paymentMethod,
    } as any

    mutateCalculatedCharges(data)
  }

  async function handleSendMoney() {
    const validAmount = formatOriginalAmountBeforeSubmit(String(watchAmount))
    if (Number(newCalculatedCharges?.totalAmount) > Number(amount)) {
      toast.show(_(msg`Total amount exceeds your wallet amount.`), {
        type: 'error',
      })
      return
    }
    const pin = await showPinLock()

    if (pin) {
      const data = {
        pins: pin,
        walletId,
        amount: validAmount,
        paymentId: watchPaymentMethod,
      } as withdrawalInfoProps
      mutate(data)
    } else {
      return
    }
  }

  const handleCreatePayment = () => {
    paymentRefModal.current?.close()
    navigation.navigate('CreatBeneficiaryAccountScreen', {
      currencyName: currencyName,
      routeFrom: 'Wallet',
    })
  }

  const cancelPage = () => {
    if (switchPage) {
      showBackAddFundBankMagicModal()
    } else {
      navigation.goBack()
    }
  }
  const onPressBack = () => {
    if (switchPage) {
      setSwitchPage(false)
    } else {
      navigation.goBack()
    }
  }

  useRefreshOnFocus(refetchPayment)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View>
        <View style={[a.flex_row, a.justify_between, a.align_center]}>
          <BackButtonHeader
            title={_(msg`Send Money`)}
            style={[a.px_md]}
            onPressBack={onPressBack}
          />
          <View style={[a.pr_lg]}>
            {switchPage && (
              <Button
                label="biometrics"
                color="negative_subtle"
                style={[a.rounded_full, {width: 40, height: 40}]}
                onPress={cancelPage}>
                <ButtonIcon icon={CloseIcon} size="md" />
              </Button>
            )}
          </View>
        </View>
      </View>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <LayoutAnimationConfig skipEntering skipExiting>
          <View style={[a.mt_5xl, a.px_lg]}>
            {!switchPage && (
              <ScreenTransition>
                <View>
                  <View
                    style={[
                      a.flex_1,
                      a.rounded_sm,
                      a.justify_center,
                      a.py_md,
                      {backgroundColor: t.palette.contrast_25},
                    ]}>
                    <View style={[a.px_sm]}>
                      <View
                        style={[
                          a.align_center,
                          a.flex_row,
                          a.justify_center,
                          a.gap_sm,
                        ]}>
                        {currencyName === 'XOF' ? (
                          <View
                            style={[
                              a.rounded_full,
                              a.justify_center,
                              a.align_center,
                              {
                                width: 40,
                                height: 40,
                                backgroundColor: t.palette.positive_700,
                              },
                            ]}>
                            <Image
                              accessibilityIgnoresInvertColors
                              source={Assets_Images.xof_img}
                              style={{
                                width: 30,
                                height: 30,
                              }}
                            />
                          </View>
                        ) : (
                          <Image
                            accessibilityIgnoresInvertColors
                            source={{uri: roundFlagURL}}
                            style={[
                              {
                                width: 35,
                                height: 35,
                              },
                            ]}
                          />
                        )}

                        <Text style={[a.font_bold, a.text_xl, a.text_center]}>
                          {currencyName}
                        </Text>
                      </View>

                      <TextField.LabelText nativeID="secondAmountRange">
                        <Trans>Amount</Trans>
                      </TextField.LabelText>
                      <View
                        style={[a.flex_row, a.align_center, a.justify_between]}>
                        <View>
                          <Controller
                            control={control}
                            name="amount"
                            rules={{
                              required: 'Amount is required',
                            }}
                            render={({field: {onChange, onBlur, value}}) => {
                              const handleCustomChange = (text: string) => {
                                if (currencyName === 'XOF') {
                                  onChange(
                                    handleNumberInputWithNoDecimal(
                                      String(value ?? ''),
                                      text.trim(),
                                    ),
                                  )
                                } else {
                                  onChange(
                                    handleNumberInput(
                                      String(value ?? ''),
                                      text.trim(),
                                    ),
                                  )
                                }
                              }
                              return (
                                <>
                                  <CustomTextInput
                                    testID="amount"
                                    style={[
                                      a.text_5xl,
                                      {
                                        color: t.palette.contrast_975,
                                        width: windowWidth * 0.8,
                                      },
                                    ]}
                                    placeholder={'0'}
                                    placeholderTextColor={
                                      t.palette.contrast_500
                                    }
                                    autoCapitalize="none"
                                    autoComplete="off"
                                    keyboardType={
                                      currencyName === 'XOF'
                                        ? 'number-pad'
                                        : 'decimal-pad'
                                    }
                                    returnKeyType="default"
                                    onBlur={onBlur}
                                    onChangeText={text =>
                                      handleCustomChange(text)
                                    }
                                    value={value}
                                  />
                                </>
                              )
                            }}
                          />
                        </View>

                        {showClear && (
                          <View style={[a.mt_md]}>
                            <Button
                              testID="searchTextInputClearBtn"
                              onPress={() => {
                                resetField('amount')
                              }}
                              label={_(msg`Clear search query`)}
                              hitSlop={HITSLOP_10}
                              size="tiny"
                              shape="round"
                              color="primary_subtle">
                              <ButtonIcon icon={X} size="xs" />
                            </Button>
                          </View>
                        )}
                      </View>
                      <Line />
                      <View
                        style={[a.flex_row, a.align_center, a.justify_between]}>
                        <View
                          style={[
                            a.flex_row,
                            a.align_center,
                            a.gap_2xs,
                            a.mt_xs,
                          ]}>
                          <Text>
                            <Trans>Bal:</Trans>
                          </Text>
                          <Text>
                            {Number(amount) === 0
                              ? '0.00'
                              : addCommas(Number(amount))}
                          </Text>
                        </View>
                      </View>
                      {errors?.amount?.ref?.name === 'amount' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            a.text_left,
                            {color: t.palette.negative_500},
                          ]}>
                          {errors?.amount?.message}
                        </Text>
                      )}
                    </View>
                  </View>
                </View>

                <View style={[a.mt_4xl]}>
                  <Controller
                    control={control}
                    rules={{
                      required: _(msg`This field is required.`),
                    }}
                    render={({field: {onChange, value}}: any) => (
                      <DropdownSelect
                        selectedValue={value}
                        onValueChange={(value: string) => {
                          onChange(value)
                        }}
                        placeholder={_(msg`Select an option`)}
                        canUnSelect={true}
                        label={_(msg`Receipient Account`)}
                        options={newPaymentFilteredData}
                        labelStyle={[
                          a.text_sm,
                          a.font_bold,
                          t.atoms.text_contrast_medium,
                          {
                            paddingBottom: 7,
                          },
                        ]}
                        dropdownStyle={{
                          minWidth: 100,
                          paddingLeft: 10,
                          height: 48,
                        }}
                        dropdownIconStyle={{top: 10, right: 8}}
                        primaryColor={t.palette.positive_300}
                        isSearchable={newPaymentFilteredData?.length > 10}
                        placeholderStyle={[
                          {
                            color: t.palette.contrast_500,
                          },
                          a.text_lg,
                        ]}
                        ref={paymentRefModal}
                        modalOptionsContainerStyle={{maxHeight: '88%'}}
                        listEmptyComponent={
                          <View style={[a.justify_center, a.align_center]}>
                            <View style={[a.mt_2xl]}>
                              {isFetchingPayment ? (
                                <Loader
                                  size="xl"
                                  style={[{color: t.palette.primary_600}]}
                                />
                              ) : (
                                <View>
                                  <Text style={[a.text_md, a.mb_md]}>
                                    <Trans>No options available</Trans>
                                  </Text>
                                  <Button
                                    style={[
                                      {backgroundColor: t.palette.primary_600},
                                    ]}
                                    label="Login"
                                    color="primary"
                                    size="small"
                                    disabled={isFetchingPayment}
                                    onPress={handleCreatePayment}>
                                    <ButtonText>
                                      <Trans>Add account</Trans>
                                    </ButtonText>
                                    <ButtonIcon
                                      icon={PlusLarge_Stroke2_Corner0_Rounded}
                                      size="sm"
                                    />
                                  </Button>
                                </View>
                              )}
                            </View>
                          </View>
                        }
                        listHeaderComponent={
                          <DropDownHeader>
                            <View
                              style={[
                                a.flex_row,
                                a.justify_between,
                                a.align_center,
                              ]}>
                              <Button
                                label={_(msg`Close`)}
                                onPress={() => paymentRefModal.current?.close()}
                                size="small"
                                color="secondary"
                                shape="round">
                                <ButtonIcon icon={CloseIcon} />
                              </Button>
                              <Button
                                label={_(msg`Close`)}
                                onPress={handleCreatePayment}
                                size="small"
                                color="secondary"
                                shape="round">
                                <ButtonIcon icon={Plus} size="md" />
                              </Button>
                            </View>
                          </DropDownHeader>
                        }
                      />
                    )}
                    name="paymentMethod"
                  />
                  {errors?.paymentMethod?.ref?.name === 'paymentMethod' && (
                    <Text
                      style={[
                        a.text_sm,
                        a.mt_xs,
                        a.text_left,
                        {color: t.palette.negative_500},
                      ]}>
                      {errors?.paymentMethod?.message}
                    </Text>
                  )}
                </View>

                <View style={[a.mt_5xl]}>
                  <Button
                    style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                    label="Login"
                    color="primary"
                    size="large"
                    disabled={isCalculatingCharges}
                    onPress={handleSubmit(onSubmit)}>
                    <ButtonText>
                      <Trans>Submit</Trans>
                    </ButtonText>
                    {isCalculatingCharges && <ButtonIcon icon={Loader} />}
                  </Button>
                </View>
              </ScreenTransition>
            )}

            {switchPage && (
              <ScreenTransition>
                <>
                  <Text style={[a.text_lg, a.font_bold]}>
                    <Trans>Transaction Information</Trans>
                  </Text>

                  <View>
                    <OrderTextInfo
                      title={_(msg`Account Number`)}
                      text={newCalculatedCharges?.payment?.accountNumber}
                      withCurrency={false}
                    />
                    <OrderTextInfo
                      title={_(msg`Account Name`)}
                      text={newCalculatedCharges?.payment?.accountName}
                      withCurrency={false}
                    />
                    <OrderTextInfo
                      title={_(msg`Bank Name`)}
                      text={newCalculatedCharges?.payment?.bankName}
                      withCurrency={false}
                    />
                    <View
                      style={[
                        a.border_b,
                        a.rounded_xs,
                        a.flex_1,
                        a.mt_4xl,
                        {borderColor: t.palette.contrast_100, borderWidth: 1},
                      ]}
                    />
                    <OrderTextInfo
                      title={_(msg`Amount`)}
                      text={addCommas(
                        Number(
                          newCalculatedCharges?.calculatedCharges
                            ?.amountToTransact,
                        ),
                      )}
                      withCurrency={true}
                      currency={newCalculatedCharges?.payment?.currency}
                    />
                    <OrderTextInfo
                      title={_(msg`Charges`)}
                      text={addCommas(
                        Number(
                          newCalculatedCharges?.calculatedCharges?.totalCharges,
                        ),
                      )}
                      withCurrency={true}
                      currency={newCalculatedCharges?.payment?.currency}
                    />
                    <View
                      style={[
                        a.rounded_xs,
                        a.flex_1,
                        a.mt_xl,
                        {
                          borderColor:
                            Number(newCalculatedCharges?.totalAmount) >
                            Number(amount)
                              ? t.palette.negative_600
                              : t.palette.contrast_100,
                          borderWidth: 1,
                        },
                      ]}
                    />
                    <OrderTextInfo
                      title={_(msg`Total Amount`)}
                      text={addCommas(
                        Number(newCalculatedCharges?.totalAmount),
                      )}
                      withCurrency={true}
                      currency={newCalculatedCharges?.payment?.currency}
                    />

                    <View
                      style={[
                        a.rounded_xs,
                        a.flex_1,
                        a.mt_xl,
                        {
                          borderColor:
                            Number(newCalculatedCharges?.totalAmount) >
                            Number(amount)
                              ? t.palette.negative_600
                              : t.palette.contrast_100,
                          borderWidth: 1,
                        },
                      ]}
                    />

                    {Number(newCalculatedCharges?.totalAmount) >
                      Number(amount) && (
                      <Text style={[{color: t.palette.negative_600}, a.mt_sm]}>
                        <Trans>Total amount exceeds your wallet amount</Trans>
                      </Text>
                    )}
                    <View style={[a.mt_5xl]}>
                      <Button
                        style={[
                          a.mt_2xl,
                          {backgroundColor: t.palette.primary_600},
                        ]}
                        label="Login"
                        color="primary"
                        size="large"
                        disabled={isSubmittingValues}
                        onPress={handleSendMoney}>
                        <ButtonText>{name}</ButtonText>
                        {isSubmittingValues && <ButtonIcon icon={Loader} />}
                      </Button>
                    </View>
                  </View>
                </>
              </ScreenTransition>
            )}
          </View>
        </LayoutAnimationConfig>
      </Layout.Content>
    </Layout.Screen>
  )
}
