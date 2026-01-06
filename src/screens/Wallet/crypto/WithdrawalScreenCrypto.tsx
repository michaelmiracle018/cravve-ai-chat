import {useRef, useState} from 'react'
import {Keyboard, View} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {CryptoIcon} from '@vnaidin/react-native-cryptocurrency-icons'
import {Controller, useForm, useWatch} from 'react-hook-form'

import {HITSLOP_10} from '#/lib/constants'
import useWait from '#/lib/hooks/useWait'
import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {windowWidth} from '#/platform/detection'
import OrderTextInfo from '#/screens/Orders/features/OrderTextInfo'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import CustomTextInput from '#/components/CustomTextInput'
import DropDownHeader from '#/components/DropDownHeader'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import useCopyToClipboard from '#/components/hooks/useCopyToClipboard'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {TimesLarge_Stroke2_Corner0_Rounded as X} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import Line from '#/components/Line'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import BackAddFundBankMagicModal from '#/components/magicModal/BackAddFundBankMagicModal'
import {showQrscan} from '#/components/magicModal/qrScan/showQrscan'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import NoteWrapper from '#/components/NoteWrapper'
import {usePinLock} from '#/components/pin/usePinLock'
import {ScreenTransition} from '#/components/ScreenTransition'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {AntDesign, FontAwesome6, MaterialIcons} from '#/constants/icons'
import {
  FETCH_All_CURRENCIES,
  FETCH_ALL_TRANSACTION_HISTORY,
} from '#/query-data/querykeys'
import {
  serviceCalculateChargesCrypto,
  serviceCryptoWithdrawal,
} from '#/services/accounts.balance.services'
import {serviceGetCurrencies} from '#/services/currency.services'
import {addCommas} from '#/utils/addCommas'
import {
  formatOriginalAmount,
  formatOriginalAmountBeforeSubmit,
} from '#/utils/decimalUtils'
import {handleNumberInput} from '#/utils/formatAmount'
import {Screen_width} from '#/utils/statusBarHeight'

export type WithdrawalInputProps = {
  amount: string
  network: any
  address: string
}

export type WithdrawalProps = {
  walletId: string
  amount: string
  walletAddress: any
  walletAddressNetwork: string
  pin: string
}

export type withdrawCharges = {
  amount: string
  currency: string
  walletAddressNetwork: string
}
export default function WithdrawalScreenCrypto({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'WithdrawalScreenCrypto'>) {
  const {currencyName, amount, walletId} = route.params
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)
  const queryClient = useQueryClient()
  const {copyToClipboard} = useCopyToClipboard()
  const targetWidth = Screen_width * 0.75
  const {showPinLock} = usePinLock()
  const [switchPage, setSwitchPage] = useState(false)
  const waitValue = useWait(300)

  const cryptoCoin = [
    {
      label: 'ERC20',
      value: 'ERC20',
      isFlag: true,
      id: 'eth',
      isCrypto: true,
      name: 'Ethereum',
      flagImg: 'eth',
    },
    {
      label: 'TRC20',
      value: 'TRC20',
      isFlag: true,
      id: 'trx',
      isCrypto: true,
      name: 'Tron',
      flagImg: 'trx',
    },
  ]

  const {
    control,
    setError,
    handleSubmit,
    resetField,
    setValue,
    formState: {errors},
  } = useForm<WithdrawalInputProps>({
    defaultValues: {
      amount: '',
      network: null,
      address: '',
    },
  })

  const watchAmount = useWatch({
    control,
    name: 'amount',
  })

  const watchPaymentAddress = useWatch({
    control,
    name: 'address',
  })

  const watchNetwork = useWatch({
    control,
    name: 'network',
  })

  const {
    isLoading: isFetchingCurrency,
    data: currencyData,
    isRefetching: isRefetchingCurrency,
  } = useQuery({
    queryKey: [FETCH_All_CURRENCIES],
    queryFn: () => serviceGetCurrencies(),
    enabled: !!waitValue,
  })

  console.log(currencyData, isFetchingCurrency, isRefetchingCurrency)

  const showClear = watchAmount && watchAmount.length > 0
  // * ============MUTATION FUNCTIONS=========
  // * SUBMIT FORM VALUES
  const {mutate, isPending: isSubmittingValues} = useMutation({
    mutationFn: (value: WithdrawalProps) => serviceCryptoWithdrawal(value),
    onSuccess: response => {
      queryClient.invalidateQueries({
        queryKey: [FETCH_ALL_TRANSACTION_HISTORY],
      })
      navigation.navigate('SingleTransactionScreen', {
        id: response?._id,
        routeName: 'WithdrawalScreen',
      })
    },
    onError: () => {
      setSwitchPage(false)
    },
  })

  // * CALCULATE CHARGES MUTATION
  const {
    mutate: mutateCalculatedCharges,
    isPending: isCalculatingCharges,
    data: newCalculatedCharges,
  } = useMutation({
    mutationFn: (value: withdrawCharges) =>
      serviceCalculateChargesCrypto(value),
    onSuccess: async () => {
      setSwitchPage(true)
    },
    onError: () => {},
  })
  // * ============MUTATION FUNCTIONS=========

  // * ============ HANDLE GO BACK=========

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
  // * ============ HANDLE GO BACK=========

  // * ============ SCAN TO PREPOPULATE ADDRESS=========

  async function onScanPress() {
    Keyboard.dismiss()
    const result = await showQrscan()

    if (!result) return
    setValue('address', result.data.data, {
      shouldValidate: false,
    })
  }
  // * ============ SCAN TO PREPOPULATE ADDRESS=========

  // * DISPLAY CHARGES FOR WITHDRAWAL
  const onSubmit = async (value: WithdrawalInputProps) => {
    const validAmount = formatOriginalAmountBeforeSubmit(value.amount)
    const realAmount = addCommas(formatOriginalAmount(Number(amount)))

    if (Number(amount) <= 0) {
      toast.show(_(msg`Your wallet is empty`), {type: 'error'})
      return
    }
    if (Number(validAmount) < 1) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Enter an amount greater than one to continue`),
      })
      return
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

    if (currencyName === 'USDT') {
      const data = {
        amount: validAmount,
        currency: currencyName,
        walletAddressNetwork: value?.network?.value,
      } as withdrawCharges
      mutateCalculatedCharges(data)
      return
    } else {
      const data = {
        amount: validAmount,
        currency: currencyName,
      } as withdrawCharges
      mutateCalculatedCharges(data)
    }
  }

  // * SEND MONEY OR WITHDRAWAL
  async function handleSendMoney() {
    const validAmount = formatOriginalAmountBeforeSubmit(watchAmount)
    if (Number(newCalculatedCharges?.totalAmount) > Number(amount)) {
      toast.show(_(msg`Total amount exceeds your wallet amount.`), {
        type: 'error',
      })
      return
    }
    const pin = await showPinLock()

    if (pin) {
      const data = {
        pin,
        walletId,
        amount: validAmount,
        walletAddress: watchPaymentAddress,
        walletAddressNetwork: watchNetwork?.value || '',
      } as WithdrawalProps

      mutate(data)
    } else {
      return
    }
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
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

      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={[a.flex_1, a.px_lg]}>
          <LayoutAnimationConfig skipEntering skipExiting>
            {!switchPage && (
              <ScreenTransition>
                <View style={[a.mt_5xl]}>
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
                          <CryptoIcon
                            symbol={currencyName?.toLowerCase()}
                            originSize={128}
                            size={38}
                          />
                          <Text
                            style={[
                              a.text_xl,
                              a.font_bold,
                              a.text_center,
                              t.atoms.text_contrast_high,
                            ]}>
                            {currencyName}
                          </Text>
                        </View>

                        <TextField.LabelText nativeID="secondAmountRange">
                          <Trans>Amount</Trans>
                        </TextField.LabelText>
                        <View
                          style={[
                            a.flex_row,
                            a.align_center,
                            a.justify_between,
                          ]}>
                          <View>
                            <Controller
                              control={control}
                              name="amount"
                              rules={{
                                required: 'Amount is required',
                              }}
                              render={({field: {onChange, onBlur, value}}) => {
                                const handleCustomChange = (text: string) => {
                                  onChange(
                                    handleNumberInput(String(value), text, 4),
                                  )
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
                                      keyboardType="decimal-pad"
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
                          style={[
                            a.flex_row,
                            a.align_center,
                            a.justify_between,
                          ]}>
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
                                : addCommas(
                                    formatOriginalAmount(String(amount)),
                                  )}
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
                    <View style={[a.mt_4xl]}>
                      <View style={[a.flex_row, a.align_center, a.gap_xs]}>
                        <View style={[a.flex_1]}>
                          <TextField.LabelText nativeID="add fund">
                            <Trans>Address</Trans>
                          </TextField.LabelText>
                          <View
                            style={[
                              a.rounded_sm,
                              {backgroundColor: t.palette.contrast_25},
                            ]}>
                            <View style={[a.flex_1]}>
                              <TextField.Root>
                                <Controller
                                  control={control}
                                  name="address"
                                  rules={{
                                    required: 'This field is required.',
                                  }}
                                  render={({
                                    field: {onChange, onBlur, value},
                                  }) => (
                                    <>
                                      <TextField.Input
                                        testID="address"
                                        style={[a.text_lg, a.px_0, a.mx_0]}
                                        placeholder={_(msg`Address`)}
                                        label={_(msg`Address`)}
                                        autoCapitalize="none"
                                        keyboardType="default"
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
                          </View>
                        </View>
                        <Button
                          style={[{height: 46}, a.mt_2xl]}
                          label="Login"
                          color="secondary"
                          size="small"
                          onPress={onScanPress}>
                          <AntDesign
                            name="scan"
                            size={20}
                            style={[t.atoms.text_contrast_high]}
                          />
                        </Button>
                      </View>
                      {errors?.address?.ref?.name === 'address' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errors?.address?.message}
                        </Text>
                      )}
                    </View>
                  </View>
                  {currencyName === 'USDT' && (
                    <View style={[a.mt_4xl]}>
                      <View>
                        <Controller
                          control={control}
                          rules={{
                            required: _(msg`This field is required.`),
                            maxLength: 12,
                          }}
                          render={({field: {onChange, value}}: any) => (
                            <MarketSelect
                              selectedValue={value}
                              onValueChange={(value: string) => {
                                onChange(value)
                              }}
                              listEmptyComponent={
                                <View
                                  style={[a.justify_center, a.align_center]}>
                                  <View style={[a.mt_2xl]}>
                                    {false ? (
                                      <Loader
                                        size="xl"
                                        style={[{color: t.palette.primary_600}]}
                                      />
                                    ) : (
                                      <View>
                                        <Text style={[a.text_md, a.mb_md]}>
                                          <Trans>No options available</Trans>
                                        </Text>
                                      </View>
                                    )}
                                  </View>
                                </View>
                              }
                              placeholder={_(msg`Select an option`)}
                              canUnSelect={true}
                              label={_(msg`Select Network`)}
                              options={cryptoCoin}
                              disabled={currencyName === 'USDC'}
                              labelStyle={[
                                a.text_sm,
                                a.font_bold,
                                t.atoms.text_contrast_medium,
                                {
                                  paddingBottom: 7,
                                },
                              ]}
                              dropdownIconStyle={{
                                top: 10,
                                right: 8,
                                backgroundColor: t.palette.contrast_25,
                                padding: 2,
                                borderRadius: 5,
                              }}
                              primaryColor={t.palette.positive_300}
                              // isSearchable={[]?.length > 10}
                              placeholderStyle={[
                                {
                                  color: t.palette.contrast_500,
                                },
                                a.text_lg,
                              ]}
                              dropdownStyle={{
                                minWidth: 100,
                                height: 48,
                                paddingLeft: 10,
                              }}
                              dropdownIcon={
                                <MaterialIcons
                                  name="arrow-drop-down"
                                  size={24}
                                  style={[t.atoms.text_contrast_high]}
                                />
                              }
                              ref={paymentRefModal}
                              modalOptionsContainerStyle={{maxHeight: '100%'}}
                              listHeaderComponent={
                                <DropDownHeader>
                                  <View
                                    style={[
                                      a.flex_row,
                                      a.justify_end,
                                      a.align_center,
                                    ]}>
                                    <Button
                                      label={_(msg`Close`)}
                                      onPress={() =>
                                        paymentRefModal.current?.close()
                                      }
                                      size="small"
                                      color="secondary"
                                      shape="round">
                                      <ButtonIcon icon={CloseIcon} />
                                    </Button>
                                  </View>
                                  <NoteWrapper
                                    containerStyle={[{borderWidth: 0}]}>
                                    <UserNote containerStyle={a.mt_xs}>
                                      <Text>
                                        <Trans>
                                          Note that only supported networks
                                          should be used for deposits. Using an
                                          unsupported network may result in loss
                                          of funds.
                                        </Trans>
                                      </Text>
                                    </UserNote>
                                  </NoteWrapper>
                                </DropDownHeader>
                              }
                            />
                          )}
                          name="network"
                        />
                        {errors?.network?.ref?.name === 'network' && (
                          <Text
                            style={[
                              a.text_sm,
                              a.mt_xs,
                              {color: t.palette.negative_500},
                            ]}>
                            {errors?.network?.message}
                          </Text>
                        )}
                      </View>
                    </View>
                  )}
                </View>

                {currencyName === 'USDC' && (
                  <View>
                    <NoteWrapper
                      textStyle={[{width: 50}]}
                      wrapperStyle={[a.mt_2xl]}>
                      <UserNote containerStyle={a.mt_xs}>
                        <Text>
                          <Trans>The network used is </Trans>
                        </Text>
                        <Text
                          style={[
                            {color: t.palette.primary_500},
                            a.font_heavy,
                          ]}>
                          {' '}
                          ETH
                        </Text>
                      </UserNote>
                    </NoteWrapper>
                  </View>
                )}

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
                  <Text style={[a.text_lg, a.font_bold, a.mt_xl]}>
                    <Trans>Transaction Information</Trans>
                  </Text>

                  <View style={[a.mt_4xl]}>
                    <Text
                      nativeID="coin"
                      style={[a.font_normal, a.mb_sm, a.text_md]}>
                      <Trans>Coin</Trans>
                    </Text>
                    <View style={[a.align_center, a.flex_row, a.gap_sm]}>
                      <CryptoIcon
                        symbol={currencyName?.toLowerCase()}
                        originSize={128}
                        size={28}
                      />
                      <Text
                        style={[
                          a.text_lg,
                          a.font_bold,
                          a.text_center,
                          t.atoms.text_contrast_high,
                        ]}>
                        {currencyName}
                      </Text>
                    </View>

                    <View style={[a.mt_xl]}>
                      <Text
                        nativeID="Address"
                        style={[a.font_normal, a.mb_xs, a.text_md]}>
                        <Trans>Address</Trans>
                      </Text>
                      <View
                        style={[a.flex_row, a.justify_between, a.align_center]}>
                        <Text
                          style={[
                            a.text_lg,
                            a.font_medium,
                            {width: targetWidth},
                          ]}>
                          {watchPaymentAddress}
                        </Text>
                        <Button
                          label="copy"
                          size="small"
                          color="secondary"
                          onPress={() =>
                            copyToClipboard(
                              watchPaymentAddress,
                              'Wallet address copied',
                            )
                          }>
                          <FontAwesome6
                            name="copy"
                            size={24}
                            style={[{color: t.palette.contrast_300}]}
                          />
                        </Button>
                      </View>
                    </View>

                    <View style={[a.mt_xl]}>
                      <Text
                        nativeID="Network"
                        style={[a.font_normal, a.mb_sm, a.text_md]}>
                        <Trans>Network</Trans>
                      </Text>

                      <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                        <CryptoIcon
                          symbol={watchNetwork?.flagImg?.toLowerCase()}
                          originSize={128}
                          size={28}
                        />
                        <Text style={[a.text_lg, a.font_medium]}>
                          {watchNetwork?.flagImg?.toUpperCase()}
                        </Text>
                      </View>
                    </View>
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
                      currency={currencyName}
                    />
                    <OrderTextInfo
                      title={_(msg`Charges`)}
                      text={addCommas(
                        Number(
                          newCalculatedCharges?.calculatedCharges?.totalCharges,
                        ),
                      )}
                      withCurrency={true}
                      currency={currencyName}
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
                      currency={currencyName}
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
                        <ButtonText>
                          <Trans>Send Money</Trans>
                        </ButtonText>
                        {isSubmittingValues && <ButtonIcon icon={Loader} />}
                      </Button>
                    </View>
                  </View>
                </>
              </ScreenTransition>
            )}
          </LayoutAnimationConfig>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
