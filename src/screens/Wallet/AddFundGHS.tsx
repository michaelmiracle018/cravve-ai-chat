import {useMemo, useRef} from 'react'
import {View} from 'react-native'
import {KeyboardAvoidingView} from 'react-native-keyboard-controller'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQuery} from '@tanstack/react-query'
import {phone as validatePhone} from 'phone'
import {Controller, useForm, useWatch} from 'react-hook-form'

import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import * as TextField from '#/components/forms/TextField'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {PlusLarge_Stroke2_Corner0_Rounded} from '#/components/icons/Plus'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {BANK_DATA} from '#/query-data/querykeys'
import {serviceCreditWallet} from '#/services/accounts.balance.services'
import {getAllBankData} from '#/services/payment.services'
import {type AddFundScreenFormSubmitValueProps} from '#/types'
import {validateAndFixNumbers} from '#/utils/validateAndFixNumbers'

export interface AddFundGHSNewProps {
  amount: string
  accountNumber: string
  network: string
}
export default function AddFundGHS({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'AddFundGHSScreen'>) {
  const {currencyName, walletId} = route.params
  const t = useTheme()
  const {_} = useLingui()
  const paymentRefModal = useRef<DropdownSelectHandle | null>(null)
  const navigation = useNavigation<NavigationProp>()

  const {
    control,
    handleSubmit,
    setError,
    // watch,
    formState: {errors},
  } = useForm<AddFundGHSNewProps>({
    defaultValues: {
      amount: '',
      accountNumber: '',
      network: '',
    },
  })

  const watchAccountNumber = useWatch({
    control,
    name: 'accountNumber',
  })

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

      const {amount, bankCode, accountNumber, walletId} =
        variables as AddFundScreenFormSubmitValueProps
      if (otp === true) {
        toast.show(_(msg`Please check your sms for an otp.`), {type: 'success'})
        navigation.navigate('AddFundGHSOtpScreen', {
          data,
          message,
          otp,
          transactionId,
          amount,
          bankCode,
          accountNumber,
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
    const validAmount = validateAndFixNumbers(value.amount)

    if (!validAmount) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      return
    }
    if (Number(validAmount) === 0) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Enter an amount greater than zero to proceed`),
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
      amount: Number(value.amount),
      bankCode: value.network,
      accountNumber: value.accountNumber,
      walletId,
    } as any
    mutate(data)
  }

  const handleCreatePayment = () => {
    paymentRefModal.current?.close()
    navigation.navigate('CreatBeneficiaryAccountScreen', {
      currencyName: currencyName,
      routeFrom: 'Wallet',
    })
  }

  useRefreshOnFocus(refetch)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Add Funds</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView
          testID="signIn"
          behavior="padding"
          style={a.flex_1}>
          <View style={[a.mt_2xl, a.px_lg]}>
            <View>
              <TextField.LabelText nativeID="add fund">
                <Trans>Amount</Trans>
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
                      name="amount"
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
                            autoComplete="cc-number"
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
                  <Text style={[a.font_bold, a.text_lg]}>GHS</Text>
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
                            // autoComplete="cc-number"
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
                              <Button
                                style={[
                                  {backgroundColor: t.palette.primary_600},
                                ]}
                                label="Login"
                                color="primary"
                                size="small"
                                disabled={isLoadingBankData}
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
                    // placeholder={_(msg`Select an option`)}
                    canUnSelect={true}
                    label={_(msg`Mobile Network`)}
                    options={[]}
                    labelStyle={[
                      a.text_sm,
                      a.font_bold,
                      t.atoms.text_contrast_medium,
                      {
                        paddingBottom: 7,
                      },
                    ]}
                    dropdownIconStyle={{top: 17, right: 8}}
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
                    }}
                    ref={paymentRefModal}
                    modalOptionsContainerStyle={{maxHeight: '88%'}}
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
                onPress={() => {
                  handleSubmit(onSubmit)
                }}>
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
