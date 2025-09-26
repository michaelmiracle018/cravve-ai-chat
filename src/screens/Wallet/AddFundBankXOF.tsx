/* eslint-disable bsky-internal/avoid-unwrapped-text */

import {useCallback, useState} from 'react'
import {View} from 'react-native'
import {LayoutAnimationConfig} from 'react-native-reanimated'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {Controller, useForm} from 'react-hook-form'

import {HITSLOP_30} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {magicModal} from '#/components/magicModal'
import BackAddFundBankMagicModal from '#/components/magicModal/BackAddFundBankMagicModal'
import {ScreenTransition} from '#/components/ScreenTransition'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {addCommas} from '#/utils/addCommas'
import {validateAndFixNumbers} from '#/utils/validateAndFixNumbers'
import TransactionHistoryTextInfo from './features/TransactionHistoryTextInfo'

export default function AddFundBankXOF() {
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
    setSwitchPage(true)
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
      <View
        style={[
          a.px_lg,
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
              <Trans>Transactions</Trans>
            </Text>
          </View>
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
                      <Text style={[a.font_bold, a.text_lg]}>XOF</Text>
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
                    disabled={false}
                    onPress={handleSubmit(onSubmit)}>
                    <ButtonText>
                      <Trans>Submit</Trans>
                    </ButtonText>
                    {false && <ButtonIcon icon={Loader} />}
                  </Button>
                </View>
              </ScreenTransition>
            )}
            {switchPage && (
              <ScreenTransition>
                <>
                  <View style={[a.mt_lg]}>
                    <View
                      style={[
                        a.border,
                        a.rounded_xs,
                        a.px_xs,
                        a.py_md,
                        {
                          borderColor: t.palette.contrast_25,
                          borderWidth: 1.5,
                        },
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
                            Please pay through one of the following means.
                          </Trans>
                        </Text>
                      </UserNote>
                      <UserNote containerStyle={a.mt_xs}>
                        <Text>
                          <Trans>You'll pay an amount of</Trans>{' '}
                          <Text
                            style={[
                              a.font_bold,
                              {color: t.palette.primary_600},
                            ]}>
                            {addCommas(Number(1000))} {'XOF'}
                          </Text>{' '}
                          <Trans>as specified in the input.</Trans>
                        </Text>
                      </UserNote>
                      <UserNote containerStyle={a.mt_xs}>
                        <Text>
                          <Trans>
                            Pay the exact amount so as to ensure succesful
                            deposit.
                          </Trans>
                        </Text>
                      </UserNote>

                      <UserNote containerStyle={a.mt_xs}>
                        <Text>
                          <Trans>
                            You can copy the item by pressing on the numbers.
                          </Trans>
                        </Text>
                      </UserNote>
                      <UserNote containerStyle={a.mt_xs}>
                        <Trans>Please click the</Trans>{' '}
                        <Text
                          style={[a.font_bold, {color: t.palette.primary_600}]}>
                          <Trans>I have paid</Trans>
                        </Text>{' '}
                        <Trans>button after making payment.</Trans>
                      </UserNote>
                    </View>
                    <View>
                      <View
                        style={[
                          a.border,
                          a.rounded_xs,
                          a.px_xs,
                          a.mt_5xl,
                          a.pb_xl,
                          {
                            borderColor: t.palette.contrast_25,
                            borderWidth: 1.5,
                          },
                        ]}>
                        <TransactionHistoryTextInfo
                          title={_(msg`Account Name`)}
                          text={'Miracle Michael'}
                          canCopyText={false}
                        />

                        <TransactionHistoryTextInfo
                          title={_(msg`Account Number`)}
                          text={2900202020}
                          isTruncate={true}
                          canCopyText={true}
                        />

                        <TransactionHistoryTextInfo
                          title={_(msg`IBAN`)}
                          text={'ujjjjj'}
                          isTruncate={true}
                          canCopyText={true}
                        />
                        <TransactionHistoryTextInfo
                          title={_(msg`Bank Name`)}
                          text={'Access Bank'}
                          canCopyText={false}
                        />

                        <TransactionHistoryTextInfo
                          title={_(msg`Amount`)}
                          text={addCommas(Number(4000))}
                          canCopyText={false}
                          withCurrency={true}
                          currency={'XOF'}
                        />
                      </View>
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
