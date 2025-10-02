import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {Controller, useForm, useFormState} from 'react-hook-form'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import {Text} from '#/components/Typography'

export default function OfflineUpdateSenderNameOrder() {
  const t = useTheme()
  const {_} = useLingui()

  const {control, handleSubmit} = useForm<{senderName: string}>({
    defaultValues: {
      senderName: '',
    },
  })

  const {errors} = useFormState({control})
  const onSubmit = (senderName: {senderName: string}) => {
    console.log('Form submitted:', senderName)
  }

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <Layout.Header.Outer>
        <Layout.Header.BackButton />
        <Layout.Header.Content>
          <Layout.Header.TitleText>
            <Trans>Update Name</Trans>
          </Layout.Header.TitleText>
        </Layout.Header.Content>
        <Layout.Header.Slot />
      </Layout.Header.Outer>
      <Layout.Content keyboardShouldPersistTaps="handled">
        <View style={[a.px_lg]}>
          <Text style={[a.mt_2xl, a.text_md, a.font_medium, a.text_center]}>
            <Trans>Update Sender's Name</Trans>
          </Text>
          <View style={[a.mt_3xl]}>
            <TextField.LabelText>
              <Trans>Sender's Name</Trans>
            </TextField.LabelText>
            <TextField.Root>
              <Controller
                control={control}
                name="senderName"
                rules={{
                  required: _(msg`This field is required.`),
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <>
                    <TextField.Input
                      testID="firstName"
                      style={[]}
                      label={_(msg`Enter sender's name`)}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      returnKeyType="next"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      defaultValue={value}
                    />
                  </>
                )}
              />
            </TextField.Root>
            {errors?.senderName?.ref?.name === 'senderName' && (
              <Text
                style={[a.text_sm, a.mt_xs, {color: t.palette.negative_500}]}>
                {errors?.senderName?.message}
              </Text>
            )}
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
                <Trans>Update</Trans>
              </ButtonText>
              {false && <ButtonIcon icon={Loader} />}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
