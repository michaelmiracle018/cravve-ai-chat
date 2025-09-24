import {useEffect, useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {Controller, useForm} from 'react-hook-form'

import {HITSLOP_20} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as Toggle from '#/components/forms/Toggle'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'
import UserNote from '#/components/UserNote'
import {AntDesign} from '#/constants/icons'

interface FormProps {
  automatedUntil: number
  consentToAutomatedTrade: boolean
  setAutomatedTrade?: boolean
}

const MIN_VALUE = 1 // Minimum allowed value
const MAX_VALUE = 24
export default function AutomaticQuote() {
  const t = useTheme()
  const navigation = useNavigation<NavigationProp>()
  const {_} = useLingui()
  const [isChecked, setIsChecked] = useState(true)

  const {
    control,
    // reset,
    handleSubmit,
    watch,
    setValue,
  } = useForm<FormProps>({
    defaultValues: {
      automatedUntil: 1,
      consentToAutomatedTrade: false,
    },
  })

  const watchAutomatedUntil = watch('automatedUntil')

  const handleInputChange = (text: string) => {
    // Remove all non-digit characters
    const cleanedText = text.replace(/[^0-9]/g, '')

    // Convert to number, default to MIN_VALUE if empty
    let num = cleanedText ? parseInt(cleanedText, 10) : MIN_VALUE

    // Enforce range between MIN_VALUE and MAX_VALUE
    num = Math.max(MIN_VALUE, Math.min(MAX_VALUE, num))

    setValue('automatedUntil', num)
  }

  const onSubmit = async (value: FormProps) => {
    console.log(value, 'JJ')
    navigation.navigate('AppearanceScreen')
  }

  useEffect(() => {
    setIsChecked(true)
    setValue('consentToAutomatedTrade', true, {
      shouldValidate: true,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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
                  size="small"
                  onPress={() => {
                    setValue('automatedUntil', watchAutomatedUntil - 1, {
                      shouldValidate: false,
                    })
                  }}>
                  <AntDesign
                    name="minus"
                    size={24}
                    style={[{color: t.palette.contrast_900}]}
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
                          //   autoComplete="cc-number"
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
                  size="small"
                  onPress={() => {
                    setValue('automatedUntil', watchAutomatedUntil + 1, {
                      shouldValidate: false,
                    })
                  }}>
                  <AntDesign
                    name="plus"
                    size={24}
                    style={[{color: t.palette.contrast_900}]}
                  />
                </Button>
              </View>
            </View>
            {/* {errors?.automatedUntil?.ref?.name === 'automatedUntil' && (
              <Text
                style={[
                  a.text_sm,
                  a.mt_xs,
                  a.text_right,
                  {color: t.palette.negative_500},
                ]}>
                {errors?.automatedUntil?.message}
              </Text>
            )} */}
          </View>
          <View style={[a.mt_xl]}>
            <Toggle.Item
              disabled={false}
              name="Automated Quote"
              value={isChecked}
              onChange={setIsChecked}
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
              disabled={false}
              onPress={handleSubmit(onSubmit)}>
              <ButtonText>
                <Trans>Submit</Trans>
              </ButtonText>
              {false && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
