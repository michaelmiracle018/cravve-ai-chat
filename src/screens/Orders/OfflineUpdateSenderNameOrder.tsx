import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useMutation, useQueryClient} from '@tanstack/react-query'
import {Controller, useForm, useFormState} from 'react-hook-form'

import {type CommonNavigatorParams} from '#/lib/routes/types'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as TextField from '#/components/forms/TextField'
import * as Layout from '#/components/Layout'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {FETCH_SINGLE_ORDER} from '#/query-data/querykeys'
import {serviceUpdateSingleOrder} from '#/services/order.services'

export default function OfflineUpdateSenderNameOrder({
  route,
}: NativeStackScreenProps<
  CommonNavigatorParams,
  'OfflineUpdateSenderNameOrderScreen'
>) {
  const {setUpdatedData, id} = route.params
  const t = useTheme()
  const {_} = useLingui()
  const queryClient = useQueryClient()

  const {control, handleSubmit, reset} = useForm<{senderName: string}>({
    defaultValues: {
      senderName: '',
    },
  })
  const {errors} = useFormState({control})

  const {mutate: mutateUpdateOrder, isPending: isLoadingUpdateOrder} =
    useMutation({
      mutationFn: (value: {orderId: string; senderName: string}) =>
        serviceUpdateSingleOrder(value),
      onSuccess: (response: any) => {
        reset()
        setUpdatedData(response)
        queryClient.invalidateQueries({
          queryKey: [FETCH_SINGLE_ORDER, id],
        })
        toast.show(_(msg`Sender Name Updates Successfully`))
      },
      onError: () => {},
    })

  // ? SUBMIT VALUES
  const onSubmit = async (value: {senderName: string}) => {
    mutateUpdateOrder({orderId: id, senderName: value.senderName})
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
                      onChangeText={text => {
                        onChange(text.trim())
                      }}
                      value={value}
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
              disabled={isLoadingUpdateOrder}
              onPress={handleSubmit(onSubmit)}>
              {isLoadingUpdateOrder ? (
                <ButtonIcon icon={Loader} />
              ) : (
                <ButtonText>
                  <Trans>Update Name</Trans>
                </ButtonText>
              )}
            </Button>
          </View>
        </View>
      </Layout.Content>
    </Layout.Screen>
  )
}
