/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useRef, useState} from 'react'
import {LayoutAnimation, View} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm, useFormState, useWatch} from 'react-hook-form'

import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import AddFundXOFMobileMoneyDialog from '#/components/dialogs/AddFundXOFMobileMoneyDialog'
import DropDownHeader from '#/components/DropDownHeader'
import DropdownSelect from '#/components/dropDownSelect/DropDownSelect'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import InputErrorMessage from '#/components/forms/InputErrorMessage'
import * as TextField from '#/components/forms/TextField'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {serviceCreditWallet} from '#/services/accounts.balance.services'
import {type AddFundScreenFormSubmitValueProps} from '#/types'
import {validateAndFixNumbers} from '#/utils/validateAndFixNumbers'
import {
  collectionXOFMobileMoneyFormSteps,
  countriesXOFCurrency,
  paymentTypeByXOFCountries,
} from './data'

interface FormProps {
  amount: string
  accountNumber: string
  countryCode?: string
  bankCode: string
}
export default function AddFundXOFMobileMoneyPage({
  route,
}: NativeStackScreenProps<
  CommonNavigatorParams,
  'AddFundXOFMobileMoneyPageScreen'
>) {
  const t = useTheme()
  const {_} = useLingui()
  const [activeStep, setActiveStep] = useState(0)
  const closeRefModal = useRef<DropdownSelectHandle | null>(null)
  const queryClient = useQueryClient()
  const addFundXOFMobileMoneyDialogControl = Dialog.useDialogControl()
  const {currencyName, walletId, paymentChannel} = route.params
  const navigation = useNavigation<NavigationProp>()

  const [countryBankCode, setCountryBankCode] = useState<
    | {
        label: string
        value: string
      }[]
    | null
    | any
  >(null)

  const {
    control,
    setError,
    reset,
    handleSubmit,
    trigger,
    resetField,
    formState: {errors},
  } = useForm<FormProps>({
    defaultValues: {
      amount: '',
      accountNumber: '',
      countryCode: '',
      bankCode: '',
    },
  })

  const watchAmount = useWatch({
    control,
    name: 'amount',
  })

  const {errors: errorsState} = useFormState({control})

  const {
    mutate,
    isPending: isSubmittingValues,
    data: response,
  } = useMutation({
    mutationFn: (value: AddFundScreenFormSubmitValueProps) =>
      serviceCreditWallet(value),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [ACCOUNT_BALANCES],
      })
      addFundXOFMobileMoneyDialogControl.open()
      reset()
      setActiveStep(0)
    },
    onError: () => {},
  })

  // NEXT STEP FUNCTION
  const nextPaymentStep = async () => {
    const fields = collectionXOFMobileMoneyFormSteps[activeStep].fields
    const formFilled = await trigger(fields as any, {shouldFocus: true})
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
    const validAmount = validateAndFixNumbers(watchAmount)
    if (!validAmount) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      return
    }
    if (!formFilled) return
    setActiveStep(cur => cur + 1)
  }

  // PREVIOUS STEP FUNCTION
  const prevPaymentStep = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)

    setActiveStep(cur => cur - 1)
  }

  const handleSelectXOFBankCode = useCallback(
    (value: string | null) => {
      resetField('bankCode', {keepError: true})

      const selected = paymentTypeByXOFCountries.find(
        item => item.countryCode === value,
      )

      if (selected) {
        setCountryBankCode(selected.paymentTypes)
      }
    },
    [countryBankCode],
  )

  const onSubmit = async (value: FormProps) => {
    const validAmount = validateAndFixNumbers(value.amount)
    if (Number(validAmount) === 0) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Enter an amount greater than zero to proceed`),
      })
      return
    }
    const bankInfo = value.bankCode.split('-')
    let bankCode
    if (bankInfo.length === 2) {
      bankCode = bankInfo[0]
    }
    const data = {
      amount: Number(validAmount),
      walletId,
      paymentChannel,
      bankCode,
      accountNumber: value.accountNumber,
      countryCode: value.countryCode,
    } as AddFundScreenFormSubmitValueProps
    mutate(data)
  }

  const onPressBack = () => {
    navigation.goBack()
  }

  return (
    <>
      <Layout.Screen testID="HomeScreen" style={[t.atoms.bg, a.mt_0]}>
        <BackButtonHeader
          title={_(msg`Add Funds`)}
          style={[a.px_md]}
          onPressBack={onPressBack}
        />

        <Layout.Content keyboardShouldPersistTaps="handled">
          <LayoutAnimationConfig skipEntering skipExiting>
            <View style={[a.px_lg, a.pb_2xl, a.mt_2xl]}>
              <Text
                style={[a.text_sm, a.font_bold, t.atoms.text_contrast_medium]}>
                Step {activeStep + 1} of {3}
              </Text>
              {activeStep === collectionXOFMobileMoneyFormSteps.length - 3 && (
                <ScreenTransition>
                  <View style={[a.mt_lg]}>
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
                              required: 'This field is required.',
                            }}
                            render={({field: {onChange, onBlur, value}}) => (
                              <>
                                <TextField.Input
                                  testID="amount"
                                  style={[a.text_lg, a.px_0, a.mx_0]}
                                  placeholder={_(msg`Enter amount`)}
                                  label={_(msg`Enter amount`)}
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
                      <View>
                        <Text style={[a.font_bold, a.text_lg]}>
                          {currencyName}
                        </Text>
                      </View>
                    </View>
                    <InputErrorMessage name="amount" errors={errors} />
                  </View>
                  <View
                    style={[a.mt_3xl, a.flex_row, a.align_center, a.gap_2xl]}>
                    <Button
                      style={[
                        a.mt_2xl,
                        a.flex_1,
                        {backgroundColor: t.palette.primary_600},
                      ]}
                      label="Login"
                      color="primary"
                      size="large"
                      disabled={false}
                      onPress={nextPaymentStep}>
                      <ButtonText>
                        <Trans>Next</Trans>
                      </ButtonText>
                    </Button>
                  </View>
                </ScreenTransition>
              )}

              {activeStep === collectionXOFMobileMoneyFormSteps.length - 2 && (
                <ScreenTransition>
                  <>
                    <View style={[a.mt_4xl]}>
                      <Controller
                        control={control}
                        rules={{
                          required: _(msg`This field is required.`),
                        }}
                        render={({field: {onChange, value}}: any) => {
                          return (
                            <DropdownSelect
                              label={_(msg`Country`)}
                              selectedValue={value}
                              onValueChange={(value: string) => {
                                handleSelectXOFBankCode(value)
                                resetField('accountNumber', {
                                  keepError: true,
                                })
                                resetField('bankCode', {
                                  keepError: true,
                                })
                                onChange(value)
                              }}
                              placeholder={_(msg`Select an option`)}
                              canUnSelect={true}
                              options={countriesXOFCurrency}
                              dropdownStyle={{
                                minWidth: 100,
                                paddingLeft: 7,
                                height: 48,
                              }}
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
                              // isSearchable
                              placeholderStyle={[
                                {
                                  color: t.palette.contrast_500,
                                },
                                a.text_lg,
                              ]}
                              ref={closeRefModal}
                              modalOptionsContainerStyle={{maxHeight: '88%'}}
                              listHeaderComponent={
                                <DropDownHeader>
                                  <View style={[a.justify_end, a.align_end]}>
                                    <Button
                                      label={_(msg`Close`)}
                                      onPress={() =>
                                        closeRefModal.current?.close()
                                      }
                                      size="small"
                                      color="secondary"
                                      shape="round">
                                      <ButtonIcon icon={CloseIcon} />
                                    </Button>
                                  </View>
                                </DropDownHeader>
                              }
                            />
                          )
                        }}
                        name="countryCode"
                      />
                      {errorsState?.countryCode?.ref?.name ===
                        'countryCode' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.countryCode?.message}
                        </Text>
                      )}
                    </View>

                    <View
                      style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
                      <Button
                        style={[
                          a.mt_2xl,
                          a.flex_1,
                          {backgroundColor: t.palette.primary_600},
                        ]}
                        label="add fund"
                        color="primary"
                        size="large"
                        disabled={false}
                        onPress={prevPaymentStep}>
                        <ButtonText>
                          <Trans>Prev</Trans>
                        </ButtonText>
                      </Button>
                      <Button
                        style={[
                          a.mt_2xl,
                          a.flex_1,
                          {backgroundColor: t.palette.primary_600},
                        ]}
                        label="add fund"
                        color="primary"
                        size="large"
                        disabled={false}
                        onPress={nextPaymentStep}>
                        <ButtonText>
                          <Trans>Next</Trans>
                        </ButtonText>
                      </Button>
                    </View>
                  </>
                </ScreenTransition>
              )}
              {activeStep === collectionXOFMobileMoneyFormSteps.length - 1 && (
                <ScreenTransition>
                  <>
                    <View style={[a.mt_4xl]}>
                      <Controller
                        control={control}
                        rules={{
                          required: _(msg`This field is required.`),
                        }}
                        render={({field: {onChange, value}}: any) => {
                          return (
                            <DropdownSelect
                              label={_(msg`Mobile Network`)}
                              selectedValue={value}
                              onValueChange={(value: any) => {
                                onChange(value)
                              }}
                              placeholder={_(msg`Select an option`)}
                              canUnSelect={true}
                              options={countryBankCode}
                              dropdownStyle={{
                                minWidth: 100,
                                paddingLeft: 7,
                                height: 48,
                              }}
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
                              // isSearchable
                              placeholderStyle={[
                                {
                                  color: t.palette.contrast_500,
                                },
                                a.text_lg,
                              ]}
                              ref={closeRefModal}
                              modalOptionsContainerStyle={{maxHeight: '88%'}}
                              listHeaderComponent={
                                <DropDownHeader>
                                  <View style={[a.justify_end, a.align_end]}>
                                    <Button
                                      label={_(msg`Close`)}
                                      onPress={() =>
                                        closeRefModal.current?.close()
                                      }
                                      size="small"
                                      color="secondary"
                                      shape="round">
                                      <ButtonIcon icon={CloseIcon} />
                                    </Button>
                                  </View>
                                </DropDownHeader>
                              }
                            />
                          )
                        }}
                        name="bankCode"
                      />
                      {errorsState?.bankCode?.ref?.name === 'bankCode' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.bankCode?.message}
                        </Text>
                      )}
                    </View>

                    <View style={[a.mt_xl]}>
                      <TextField.LabelText nativeID="add fund">
                        <Trans>Account Number</Trans>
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
                                    placeholder={_(
                                      msg`Enter your account number`,
                                    )}
                                    label={_(msg`Enter your account number`)}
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
                      {errorsState?.accountNumber?.ref?.name ===
                        'accountNumber' && (
                        <Text
                          style={[
                            a.text_sm,
                            a.mt_xs,
                            {color: t.palette.negative_500},
                          ]}>
                          {errorsState?.accountNumber?.message}
                        </Text>
                      )}
                    </View>

                    <View
                      style={[a.mt_5xl, a.flex_row, a.align_center, a.gap_2xl]}>
                      {!isSubmittingValues && (
                        <Button
                          style={[
                            a.mt_2xl,
                            a.flex_1,
                            {backgroundColor: t.palette.primary_600},
                          ]}
                          label="add fund"
                          color="primary"
                          size="large"
                          disabled={isSubmittingValues}
                          onPress={prevPaymentStep}>
                          <ButtonText>
                            <Trans>Prev</Trans>
                          </ButtonText>
                        </Button>
                      )}
                      <Button
                        style={[
                          a.mt_2xl,
                          a.flex_1,
                          {backgroundColor: t.palette.primary_600},
                        ]}
                        label="add fund"
                        color="primary"
                        size="large"
                        disabled={isSubmittingValues}
                        onPress={handleSubmit(onSubmit)}>
                        {isSubmittingValues && <ButtonIcon icon={Loader} />}

                        <ButtonText>
                          <Trans>Submit</Trans>
                        </ButtonText>
                      </Button>
                    </View>
                  </>
                </ScreenTransition>
              )}
            </View>
          </LayoutAnimationConfig>
        </Layout.Content>
      </Layout.Screen>
      <AddFundXOFMobileMoneyDialog
        dialogControl={addFundXOFMobileMoneyDialogControl}
        link={response?.collection?.paymentUrl}
        charges={response?.collection?.fee}
        amount={response?.collection?.amount}
        currency={response?.collection?.currency}
      />
    </>
  )
}
