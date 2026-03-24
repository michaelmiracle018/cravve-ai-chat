import {useMemo, useRef} from 'react'
import {View} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {Image} from 'expo-image'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQuery} from '@tanstack/react-query'
import {phone as validatePhone} from 'phone'
import {Controller, useForm, useWatch} from 'react-hook-form'

import {HITSLOP_10} from '#/lib/constants'
import {usePreventBack} from '#/lib/hooks/usePreventBack'
import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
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
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {TimesLarge_Stroke2_Corner0_Rounded as X} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import Line from '#/components/Line'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {BANK_DATA} from '#/query-data/querykeys'
import {serviceCreditWallet} from '#/services/accounts.balance.services'
import {getAllBankData} from '#/services/payment.services'
import {type AddFundScreenFormSubmitValueProps} from '#/types'
import {addCommas} from '#/utils/addCommas'
import {formatOriginalAmountBeforeSubmit} from '#/utils/decimalUtils'
import {handleNumberInput, normalizeToLocalNumber} from '#/utils/formatAmount'

export interface AddFundGHSNewProps {
  amount: string
  accountNumber: string
  network: string
}
export default function AddFundGHS({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'AddFundGHSScreen'>) {
  const {currencyName, walletId, amount, roundFlagURL} = route.params
  const t = useTheme()
  const {_} = useLingui()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)
  const navigation = useNavigation<NavigationProp>()
  usePreventBack(true)

  const {
    control,
    handleSubmit,
    setError,
    resetField,
    formState: {errors},
  } = useForm<AddFundGHSNewProps>({
    defaultValues: {
      amount: '',
      accountNumber: '',
      network: '',
    },
  })

  const watchAmount = useWatch({
    control,
    name: 'amount',
  })

  const watchAccountNumber = useWatch({
    control,
    name: 'accountNumber',
  })

  const showClear = watchAmount && watchAmount.length > 0

  // * SUBMIT FORM VALUES
  const {
    mutate,
    isPending: isSubmittingValues,
    variables,
  } = useMutation({
    mutationFn: (value: AddFundScreenFormSubmitValueProps) =>
      serviceCreditWallet(value),
    onSuccess: response => {
      const {data, transactionId, message, otp} = response?.collection
      if (otp === true) {
        toast.show(_(msg`Please check your sms for an otp.`), {type: 'success'})
        navigation.navigate('AddFundGHSOtpScreen', {
          data,
          message,
          otp,
          transactionId,
          amount: variables?.amount,
          bankCode: variables?.bankCode,
          accountNumber: variables?.accountNumber,
          walletId,
        })
      }
    },
    onError: () => {},
  })

  // ? FETCH BANK DETAILS FOR USERS TO SELECT
  const {
    isLoading: isLoadingBankData,
    data: bankDataInfo,
    refetch,
  } = useQuery({
    queryKey: [BANK_DATA, currencyName],
    refetchOnMount: true,
    queryFn: () => getAllBankData({currency: currencyName}),
    enabled: !!currencyName,
    staleTime: 1000 * 60 * 30,
  })

  const sortedBankInfo = useMemo(() => {
    if (bankDataInfo) {
      const newData = bankDataInfo.filter(
        (item: any) => item.channel === 'MOMO',
      )
      const modifideData = newData.map((p: any) =>
        p.name === 'Vodafone' ? {...p, name: 'Telecel'} : p,
      )
      return modifideData
    }
    return []
  }, [bankDataInfo])

  const selectedBankData = useMemo(() => {
    if (sortedBankInfo) {
      let transformedData = sortedBankInfo.map((bank: any) => ({
        label: bank.name,
        value: bank.code,
      }))

      return transformedData
    }
  }, [sortedBankInfo])

  const {isValid} = validatePhone(`+233${watchAccountNumber}`)

  const onSubmit = async (value: AddFundGHSNewProps) => {
    const validAmount = formatOriginalAmountBeforeSubmit(value.amount)

    if (!validAmount) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      return
    }
    if (Number(validAmount) < 1) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Amount should be 1 and above`),
      })
      return
    }

    if (!isValid) {
      setError('accountNumber', {
        type: 'manual',
        message: _(msg`Enter a valid number`),
      })
      return
    }
    const data = {
      amount: validAmount,
      bankCode: value.network,
      accountNumber: value.accountNumber,
      walletId,
    } as any

    mutate(data)
  }

  const onPressBack = () => {
    navigation.goBack()
  }

  useRefreshOnFocus(refetch)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <BackButtonHeader
        title={_(msg`Add Funds`)}
        style={[a.px_md]}
        onPressBack={onPressBack}
      />

      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={a.flex_1}>
          <View style={[a.mt_5xl, a.px_lg]}>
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
                    <Text style={[a.font_bold, a.text_xl, a.text_center]}>
                      {currencyName}
                    </Text>
                  </View>

                  <TextField.LabelText nativeID="secondAmountRange">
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
                                // isIOS && {height: 100},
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
                                onChange(
                                  handleNumberInput(String(value), text.trim()),
                                )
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
              <TextField.LabelText nativeID="add fund">
                <Trans>Mobile Money Number</Trans>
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
                      name="accountNumber"
                      rules={{
                        required: 'This field is required.',
                      }}
                      render={({field: {onChange, onBlur, value}}) => (
                        <>
                          <TextField.Input
                            testID="accountNumber"
                            style={[a.text_lg, a.px_0, a.mx_0]}
                            placeholder={_(msg`Mobile money number`)}
                            label={_(msg`Mobile money number`)}
                            autoCapitalize="none"
                            autoComplete="cc-number"
                            keyboardType="numeric"
                            returnKeyType="default"
                            onBlur={onBlur}
                            onChangeText={text => {
                              const formatted = normalizeToLocalNumber(text)
                              onChange(formatted)
                            }}
                            value={value}
                          />
                        </>
                      )}
                    />
                  </TextField.Root>
                </View>
              </View>
              {errors?.accountNumber?.ref?.name === 'accountNumber' && (
                <Text
                  style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                  {errors?.accountNumber?.message}
                </Text>
              )}
            </View>

            <View style={[a.mt_4xl]}>
              <Controller
                control={control}
                rules={{
                  required: _(msg`This field is required.`),
                  maxLength: 12,
                }}
                render={({field: {onChange, value}}: any) => (
                  <DropdownSelect
                    selectedValue={value}
                    onValueChange={(value: string) => {
                      onChange(value)
                    }}
                    listEmptyComponent={
                      <View style={[a.justify_center, a.align_center]}>
                        <View style={[a.mt_2xl]}>
                          {isLoadingBankData ? (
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
                    // placeholder={_(msg`Select an option`)}
                    canUnSelect={true}
                    label={_(msg`Mobile Network`)}
                    options={selectedBankData}
                    labelStyle={[
                      a.text_sm,
                      a.font_bold,
                      t.atoms.text_contrast_medium,
                      {
                        paddingBottom: 7,
                      },
                    ]}
                    dropdownIconStyle={{top: 10, right: 8}}
                    primaryColor={t.palette.positive_300}
                    isSearchable={selectedBankData?.length > 10}
                    placeholderStyle={[
                      {
                        color: t.palette.contrast_500,
                      },
                      a.text_lg,
                    ]}
                    dropdownStyle={{
                      minWidth: 100,
                      paddingLeft: 10,
                      height: 48,
                    }}
                    ref={paymentRefModal}
                    modalOptionsContainerStyle={{maxHeight: '88%'}}
                    listHeaderComponent={
                      <DropDownHeader>
                        <View
                          style={[a.flex_row, a.justify_end, a.align_center]}>
                          <Button
                            label={_(msg`Close`)}
                            onPress={() => paymentRefModal.current?.close()}
                            size="small"
                            color="secondary"
                            shape="round">
                            <ButtonIcon icon={CloseIcon} />
                          </Button>
                        </View>
                        <View>
                          <Text
                            style={[
                              a.font_bold,
                              a.text_sm,
                              a.text_center,
                              a.rounded_xs,
                              {
                                backgroundColor: t.palette.warning_200,
                                width: 40,
                              },
                            ]}>
                            <Trans>Note</Trans>
                          </Text>
                          <UserNote containerStyle={a.mt_xs}>
                            <Text style={[a.text_sm, a.font_medium, a.mt_xs]}>
                              <Trans>We recommend you use</Trans>
                              <Text
                                style={[
                                  {color: t.palette.primary_600},
                                  a.font_bold,
                                ]}>
                                {' '}
                                {''}
                                <Trans>MTN</Trans>
                              </Text>{' '}
                              {''}
                              <Trans>for all your deposit.</Trans>
                            </Text>
                          </UserNote>
                        </View>
                      </DropDownHeader>
                    }
                  />
                )}
                name="network"
              />
              {errors?.network?.ref?.name === 'network' && (
                <Text
                  style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                  {errors?.network?.message}
                </Text>
              )}
            </View>

            <View style={[a.mt_5xl]}>
              <Button
                style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
                label="Add Fund"
                color="primary"
                size="large"
                disabled={isSubmittingValues}
                onPress={handleSubmit(onSubmit)}>
                <ButtonText>Add Fund</ButtonText>
                {isSubmittingValues && <ButtonIcon icon={Loader} />}
              </Button>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Layout.Content>
    </Layout.Screen>
  )
}
