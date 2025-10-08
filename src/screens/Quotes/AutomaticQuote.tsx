/* eslint-disable react-hooks/exhaustive-deps */
import {useEffect, useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm} from 'react-hook-form'

import {HITSLOP_20} from '#/lib/constants'
import {
  type CommonNavigatorParams,
  type NativeStackScreenProps,
  type NavigationProp,
} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as Toggle from '#/components/forms/Toggle'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {AntDesign} from '#/constants/icons'
import {
  FETCHALLMARKETS,
  GET_ALL_ADVERTS,
  SINGLE_CURRENCY_PAIR,
  UPDATE_CURRENCY_PAIR,
} from '#/query-data/querykeys'
import {serviceUpdateCurrencyPair} from '#/services/currencyPair.services'

interface FormProps {
  automatedUntil: number
  consentToAutomatedTrade: boolean
  setAutomatedTrade?: boolean
}

const MIN_VALUE = 1 // Minimum allowed value
const MAX_VALUE = 24
export default function AutomaticQuote({
  route,
}: NativeStackScreenProps<CommonNavigatorParams, 'AutomaticQuoteScreen'>) {
  const t = useTheme()
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const [isChecked, setIsChecked] = useState(true)
  const queryClient = useQueryClient()
  const {id, scheduler} = route.params

  const {control, reset, handleSubmit, watch, setValue} = useForm<FormProps>({
    defaultValues: {
      automatedUntil: 1,
      consentToAutomatedTrade: false,
    },
  })

  const watchAutomatedUntil = watch('automatedUntil')

  const handleInputChange = (text: string) => {
    const cleanedText = text.replace(/[^0-9]/g, '')
    let num = cleanedText ? parseInt(cleanedText, 10) : MIN_VALUE
    num = Math.max(MIN_VALUE, Math.min(MAX_VALUE, num))
    setValue('automatedUntil', num)
  }
  const {mutate, isPending} = useMutation({
    mutationFn: (value: any) => serviceUpdateCurrencyPair(value),
    mutationKey: [UPDATE_CURRENCY_PAIR],
    onSuccess: () => {
      toast.api.dismiss()
      const timeInHours =
        Number(watchAutomatedUntil) > 1 ? _(msg`hours`) : _(msg`hour`)
      const toastMsg = _(msg`Automated trade has been set for`)
      toast.show(`${toastMsg} ${watchAutomatedUntil} ${timeInHours}`)
      queryClient.invalidateQueries({
        queryKey: [SINGLE_CURRENCY_PAIR],
      })
      queryClient.invalidateQueries({
        queryKey: [FETCHALLMARKETS],
      })
      queryClient.invalidateQueries({
        queryKey: [GET_ALL_ADVERTS],
      })
      navigation.goBack()
      reset()
    },
  })

  const onSubmit = async (value: FormProps) => {
    if (!value.consentToAutomatedTrade) {
      const toastMsg = _(msg`Please check the box to consent.`)
      toast.show(`${toastMsg}`, {type: 'warning'})
      return
    }
    const data = {
      scheduler: {
        automatedUntil: Number(value.automatedUntil),
        consentToAutomatedTrade: value.consentToAutomatedTrade,
        setAutomatedTrade: true,
      },
    }
    mutate({id, data})
  }

  useEffect(() => {
    setIsChecked(scheduler?.consentToAutomatedTrade)
    setValue('consentToAutomatedTrade', scheduler?.consentToAutomatedTrade, {
      shouldValidate: true,
    })
  }, [scheduler?.consentToAutomatedTrade])

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Automated Quote</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_md]}>
          <View style={[a.mt_4xl]}>
            <TextField.LabelText nativeID="firstRate">
              <Trans>Automated Until</Trans>
            </TextField.LabelText>
            <View
              style={[
                a.flex_row,
                a.align_center,
                a.justify_between,
                a.rounded_sm,
                // a.px_md,
                {backgroundColor: t.palette.contrast_25},
              ]}>
              <View style={[a.flex_1]}>
                <Button
                  style={[
                    a.justify_center,
                    a.align_center,
                    a.rounded_full,
                    {
                      backgroundColor: t.palette.contrast_25,
                      width: 45,
                      height: 45,
                    },
                  ]}
                  disabled={watchAutomatedUntil <= 1}
                  testID="Minus"
                  label={_(msg`Minus`)}
                  hitSlop={HITSLOP_20}
                  color="secondary"
                  onPress={() => {
                    setValue('automatedUntil', watchAutomatedUntil - 1, {
                      shouldValidate: false,
                    })
                  }}>
                  <AntDesign
                    name="minus"
                    size={24}
                    style={[
                      {
                        color:
                          watchAutomatedUntil <= 1
                            ? t.palette.contrast_400
                            : t.palette.contrast_900,
                      },
                    ]}
                  />
                </Button>
              </View>

              <View style={[a.flex_1]}>
                <TextField.Root>
                  <Controller
                    control={control}
                    name="automatedUntil"
                    rules={{
                      required: 'Number is required',
                    }}
                    render={({field: {onBlur, value}}: any) => (
                      <>
                        <TextField.Input
                          testID="automatedUntil"
                          style={[a.text_lg, a.px_0, a.mx_0]}
                          label={'1'}
                          autoCapitalize="none"
                          keyboardType="numeric"
                          returnKeyType="default"
                          onBlur={onBlur}
                          onChangeText={text => {
                            handleInputChange(text.trim())
                          }}
                          value={value.toString()}
                        />
                      </>
                    )}
                  />
                </TextField.Root>
              </View>
              <View>
                <Button
                  style={[
                    a.justify_center,
                    a.align_center,
                    a.rounded_full,
                    {
                      backgroundColor: t.palette.contrast_25,
                      width: 45,
                      height: 45,
                    },
                  ]}
                  testID="Plus"
                  label={_(msg`Plus`)}
                  hitSlop={HITSLOP_20}
                  disabled={watchAutomatedUntil > 23}
                  color="secondary"
                  onPress={() => {
                    setValue('automatedUntil', watchAutomatedUntil + 1, {
                      shouldValidate: false,
                    })
                  }}>
                  <AntDesign
                    name="plus"
                    size={24}
                    style={[
                      {
                        color:
                          watchAutomatedUntil > 23
                            ? t.palette.contrast_400
                            : t.palette.contrast_900,
                      },
                    ]}
                  />
                </Button>
              </View>
            </View>
          </View>
          <View style={[a.mt_xl]}>
            <Toggle.Item
              disabled={scheduler?.consentToAutomatedTrade}
              name="Automated Quote"
              value={isChecked}
              onChange={() => {
                setIsChecked(!isChecked)
                setValue('consentToAutomatedTrade', !isChecked, {
                  shouldValidate: false,
                })
              }}
              label="Click me">
              <Toggle.Switch />
              <Toggle.LabelText>
                <Trans>Consent to automatic trading?</Trans>
              </Toggle.LabelText>
            </Toggle.Item>
          </View>

          <View
            style={[
              a.border,
              a.rounded_xs,
              a.px_xs,
              a.py_md,
              a.mt_5xl,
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
                <Trans>Automatic trade has been set for</Trans>{' '}
                {`${watchAutomatedUntil} ${watchAutomatedUntil > 1 ? 'hours' : 'hour'}`}
              </Text>
            </UserNote>
            <UserNote containerStyle={a.mt_xs}>
              <Text>
                <Trans>
                  Your consent is needed to proceed with the automatic trade.
                </Trans>
              </Text>
            </UserNote>
          </View>

          <View style={[a.mt_5xl]}>
            <Button
              style={[a.mt_2xl, {backgroundColor: t.palette.primary_600}]}
              label="Login"
              color="primary"
              size="large"
              disabled={isPending}
              onPress={handleSubmit(onSubmit)}>
              <ButtonText>
                <Trans>Submit</Trans>
              </ButtonText>
              {isPending && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
