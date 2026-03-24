import {View} from 'react-native'
import {Image} from 'expo-image'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQueryClient} from '@tanstack/react-query'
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
import {CryptoIcon} from '#/components/CryptoIcons'
import CustomTextInput from '#/components/CustomTextInput'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as X} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import Line from '#/components/Line'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {Assets_Images} from '#/constants/images'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {serviceMoveFund} from '#/services/accounts.balance.services'
import {addCommas} from '#/utils/addCommas'
import {
  formatNumberBeforeSubmit,
  handleNumberInput,
  handleNumberInputWithNoDecimal,
} from '#/utils/formatAmount'

interface FormProps {
  amount: string
}
interface MoveFundProps {
  amount: number
  fromWalletId: string | undefined
  toWalletId: string | undefined
}
export default function MoveFunds({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'MoveFundScreen'>) {
  const {
    currencyName,
    amount,
    fromWalletId,
    toWalletId,
    walletType,
    currencyShortHand,
    isCrypto,
    roundFlagURL,
  } = route.params
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const queryClient = useQueryClient()

  const {
    control,
    reset,
    handleSubmit,
    resetField,
    setError,
    setValue,
    formState: {errors},
  } = useForm<FormProps>({
    defaultValues: {
      amount: '',
    },
  })

  const watchNumber = useWatch({
    control,
    name: 'amount',
  })
  const showClear = watchNumber && watchNumber.length > 0

  const {
    mutate: mutateMoveFund,
    isPending: isCalculatingFund,
    variables,
  } = useMutation({
    mutationFn: (value: MoveFundProps) => serviceMoveFund(value),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [ACCOUNT_BALANCES],
      })

      const walletAccount =
        walletType === 'MAIN_WALLET'
          ? _(msg`trading account`)
          : _(msg`main account`)
      const moveTo = _(msg`moved to`)
      const successText = _(msg`successfully`)
      toast.show(
        `${addCommas(Number(variables?.amount))} ${currencyName} ${moveTo} ${walletAccount} ${successText}`,
        {type: 'success'},
      )
      reset()
      navigation.navigate('HomeScreen')
    },
    onError: () => {},
  })

  const onSubmit = async (value: FormProps) => {
    const validAmount = formatNumberBeforeSubmit(String(value.amount))
    if (Number(amount) <= 0) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Your wallet is empty`),
      })
      toast.show(_(msg`Your wallet is empty`), {type: 'error'})
      return
    }
    if (Number(validAmount) < 1) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Amount should be 1 and above`),
      })
      toast.show(_(msg`Amount should be 1 and above`), {type: 'error'})
      return
    }

    if (!validAmount) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      return
    }

    if (Number(validAmount) > Number(amount)) {
      setError('amount', {
        type: 'manual',
        message: _(msg`You don't have enough funds`),
      })
      toast.show(_(msg`You don't have enough funds`), {type: 'warning'})
      return
    }

    mutateMoveFund({amount: Number(validAmount), fromWalletId, toWalletId})
  }

  const onPressBack = () => {
    navigation.goBack()
  }
  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <BackButtonHeader
        title={_(msg`Move Funds`)}
        style={[a.px_md]}
        onPressBack={onPressBack}
      />
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.mt_5xl, a.px_lg]}>
          <Text style={[a.text_center, a.text_md, a.font_medium]}>
            <Trans>Move funds to</Trans>{' '}
            <Text
              style={[
                {color: t.palette.primary_500},
                a.text_md,
                a.font_medium,
              ]}>
              {walletType === 'MAIN_WALLET'
                ? _(msg`Trading Account`)
                : _(msg`Main Account`)}
            </Text>
          </Text>

          <View style={[a.mt_4xl]}>
            <View
              style={[
                a.flex_1,
                a.rounded_sm,
                a.justify_center,
                a.py_md,
                {backgroundColor: t.palette.contrast_25},
              ]}>
              <View style={[a.px_sm]}>
                <View>
                  <View
                    style={[
                      a.flex_row,
                      a.justify_center,
                      a.align_center,
                      a.gap_sm,
                    ]}>
                    {!isCrypto ? (
                      <>
                        {currencyShortHand === 'XOF' ||
                        currencyShortHand === 'XAF' ? (
                          <View
                            style={[
                              a.rounded_full,
                              a.justify_center,
                              a.align_center,
                              {
                                width: 35,
                                height: 35,
                                backgroundColor: t.palette.positive_700,
                              },
                            ]}>
                            <Image
                              accessibilityIgnoresInvertColors
                              source={Assets_Images.xof_img}
                              style={{
                                width: 35,
                                height: 35,
                              }}
                            />
                          </View>
                        ) : currencyShortHand === 'NGN' ||
                          currencyShortHand === 'GHS' ? (
                          <View style={[a.justify_center, a.align_center]}>
                            <Image
                              accessibilityIgnoresInvertColors
                              source={{uri: roundFlagURL}}
                              style={[
                                a.rounded_sm,
                                {
                                  width: 35,
                                  height: 35,
                                },
                              ]}
                            />
                          </View>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <CryptoIcon
                          symbol={currencyShortHand?.toLowerCase()}
                          originSize={128}
                          size={38}
                        />
                      </>
                    )}
                    <View style={[a.justify_center, a.align_center]}>
                      <Text style={[a.text_2xl, a.font_medium]}>
                        {currencyName}
                      </Text>
                    </View>
                  </View>
                </View>

                <TextField.LabelText nativeID="amount">
                  <Trans>Amount</Trans>
                </TextField.LabelText>
                <View style={[a.flex_row, a.align_center, a.justify_between]}>
                  <View>
                    <Controller
                      control={control}
                      name="amount"
                      rules={{
                        required: 'Amount is required',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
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
                            placeholderTextColor={t.palette.contrast_500}
                            autoCapitalize="none"
                            autoComplete="off"
                            keyboardType="decimal-pad"
                            returnKeyType="default"
                            onBlur={onBlur}
                            onChangeText={text => {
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
                            }}
                            value={value}
                          />
                        </>
                      )}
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
                <View style={[a.flex_row, a.align_center, a.justify_between]}>
                  <View
                    style={[a.flex_row, a.align_center, a.gap_2xs, a.mt_xs]}>
                    <Text>
                      <Trans>Bal:</Trans>
                    </Text>
                    <Text>{addCommas(Number(amount))}</Text>
                  </View>
                  <Button
                    size="small"
                    label={_(msg`Log In`)}
                    style={[a.px_0]}
                    onPress={() => {
                      setValue('amount', String(amount), {shouldValidate: true})
                    }}>
                    <ButtonText style={[{color: t.palette.primary_600}]}>
                      <Trans>Max</Trans>
                    </ButtonText>
                  </Button>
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
          <View />
          <View style={[a.mt_5xl]}>
            <Button
              style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="large"
              disabled={isCalculatingFund}
              onPress={handleSubmit(onSubmit)}>
              <ButtonText>
                <Trans>Move Fund</Trans>
              </ButtonText>
              {isCalculatingFund && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
