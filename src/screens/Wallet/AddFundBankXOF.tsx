import {useCallback, useState} from 'react'
import {View} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation} from '@tanstack/react-query'
import {Controller, useForm} from 'react-hook-form'

import {HITSLOP_30} from '#/lib/constants'
import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import BackAddFundBankMagicModal from '#/components/magicModal/BackAddFundBankMagicModal'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import {serviceCreditWallet} from '#/services/accounts.balance.services'
import {
  type AddFundScreenFormSubmitValueProps,
  type newDataProps,
} from '#/types'
import {validateAndFixNumbers} from '#/utils/validateAndFixNumbers'
import AddFundBankXOFData from './features/AddFundBankXOFData'

export default function AddFundBankXOF({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'AddFundBankXOFScreen'>) {
  const {currencyName, walletId, paymentChannel} = route.params

  const t = useTheme()
  const {_} = useLingui()
  const [switchPage, setSwitchPage] = useState(false)
  const navigation = useNavigation<NavigationProp>()

  const {
    control,
    handleSubmit,
    setError,
    formState: {errors},
  } = useForm<{amount: string}>({
    defaultValues: {
      amount: '',
    },
  })

  // * SUBMIT FORM VALUES
  const {
    mutate,
    isPending: isSubmittingValues,
    data,
    variables,
  } = useMutation({
    mutationFn: (value: AddFundScreenFormSubmitValueProps) =>
      serviceCreditWallet(value),
    onSuccess: () => {
      setSwitchPage(true)
    },
    onError: () => {
      setSwitchPage(false)
    },
  })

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

  const onSubmit = async (value: {amount: string}) => {
    const validAmount = validateAndFixNumbers(value.amount)
    if (Number(validAmount) === 0) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Enter an amount greater than zero to proceed`),
      })
      return
    }

    if (!validAmount) {
      setError('amount', {
        type: 'manual',
        message: _(msg`Invalid parameter`),
      })
      return
    }
    const data = {
      amount: Number(validAmount),
      walletId,
      paymentChannel,
    } as AddFundScreenFormSubmitValueProps
    mutate(data)
  }

  const onPressBack = useCallback(() => {
    if (switchPage) {
      showBackAddFundBankMagicModal()
    } else {
      navigation.goBack()
    }
  }, [navigation, switchPage])

  return (
    <Layout.Screen testID="add fund" style={[t.atoms.bg]}>
      <View style={[a.px_lg, a.justify_between, a.align_center, a.flex_row]}>
        <View
          style={[
            a.flex_row,
            a.justify_between,
            a.align_center,
            a.pb_lg,
            a.border_b,
            t.atoms.border_contrast_low,
          ]}>
          <View style={[a.flex_row, a.align_center, a.gap_sm]}>
            <View style={[a.flex_row, a.align_center]}>
              <Button
                label={_(msg`Go back`)}
                size="small"
                color="secondary"
                shape="square"
                onPress={onPressBack}
                hitSlop={HITSLOP_30}
                style={[
                  {marginLeft: -Layout.BUTTON_VISUAL_ALIGNMENT_OFFSET},
                  a.bg_transparent,
                ]}>
                <ButtonIcon
                  icon={ArrowLeft_Stroke2_Corner0_Rounded}
                  size="lg"
                />
              </Button>

              <Text style={[a.text_md, a.font_heavy, a.leading_tight]}>
                <Trans>Transactions</Trans>
              </Text>
            </View>
          </View>
          {switchPage && (
            <Button
              label="biometrics"
              color="secondary"
              style={[
                a.justify_center,
                a.align_center,
                a.rounded_full,
                {width: 40, height: 40},
              ]}
              onPress={() => setSwitchPage(false)}>
              <ButtonIcon icon={CloseIcon} size="md" />
            </Button>
          )}
        </View>
      </View>

      <Layout.Content keyboardShouldPersistTaps="handled">
        <LayoutAnimationConfig skipEntering skipExiting>
          <View style={[a.px_lg, a.pb_2xl, a.mt_2xl]}>
            {!switchPage && (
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
                  {errors?.amount?.ref?.name === 'amount' && (
                    <Text
                      style={[
                        a.text_sm,
                        a.mt_xs,
                        {color: t.palette.negative_500},
                      ]}>
                      {errors?.amount?.message}
                    </Text>
                  )}
                </View>
                <View style={[a.mt_3xl, a.flex_row, a.align_center, a.gap_2xl]}>
                  <Button
                    style={[
                      a.mt_2xl,
                      a.flex_1,
                      {backgroundColor: t.palette.primary_600},
                    ]}
                    label="Login"
                    color="primary"
                    size="large"
                    disabled={isSubmittingValues}
                    onPress={handleSubmit(onSubmit)}>
                    <ButtonText>
                      <Trans>Submit</Trans>
                    </ButtonText>
                    {isSubmittingValues && <ButtonIcon icon={Loader} />}
                  </Button>
                </View>
              </ScreenTransition>
            )}
            {switchPage && (
              <ScreenTransition>
                <>
                  {data &&
                    data?.collection &&
                    data?.collection?.map((singleData: newDataProps) => {
                      return (
                        <AddFundBankXOFData
                          key={singleData?._id}
                          singleData={singleData}
                          amount={variables?.amount}
                          currency={currencyName}
                          walletId={walletId}
                        />
                      )
                    })}
                </>
              </ScreenTransition>
            )}
          </View>
        </LayoutAnimationConfig>
      </Layout.Content>
    </Layout.Screen>
  )
}
