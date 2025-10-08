import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {atoms as a} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {AllPAYMENTDETAILS} from '#/query-data/querykeys'
import {serviceDeletePaymentDetails} from '#/services/payment.services'

interface Props {
  dialogControl: Dialog.DialogControlProps
  id: string
  accountName: string
  accountNumber: string
  bankName: string
  currency: string
}

export default function DeletePaymentAccount({
  dialogControl,
  id,
  accountName,
  accountNumber,
  currency,
}: Props) {
  const {_} = useLingui()
  const queryClient = useQueryClient()

  // ? DELETE PAYMENT
  const {mutate, isPending} = useMutation({
    mutationFn: (value: string) => serviceDeletePaymentDetails(value),
    onSuccess: (response: any) => {
      const {data} = response
      if (data?.statusCode === 200) {
        toast.show(_(msg`Beneficiary account deleted successfully`), {
          type: 'success',
        })
        queryClient.invalidateQueries({
          queryKey: [AllPAYMENTDETAILS],
        })
      }
      dialogControl.close()
    },
    onError: () => {
      dialogControl.close()
    },
  })

  // * DELETING A PAYMENT DETAILS
  const deletePaymentDetails = async () => {
    mutate(id)
  }

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <View style={[a.justify_end, a.align_end]}>
            <Button
              label={_(msg`Close`)}
              onPress={() => dialogControl.close()}
              size="small"
              //   variant="ghost"
              color="secondary"
              shape="round">
              <ButtonIcon icon={CloseIcon} />
            </Button>
          </View>
          <View>
            <Text style={[a.text_lg, a.font_bold]}>
              <Trans>Delete Account</Trans>
            </Text>
            <Text style={[a.text_sm, a.mt_sm]}>
              <Trans>
                You will have to add it again as recipient to use it.
              </Trans>
            </Text>
            <View style={[a.mt_md]}>
              <Text style={[a.text_md]}>{accountName}</Text>

              <Text style={[a.text_md]}>
                {accountNumber} ({currency})
              </Text>
            </View>
            <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
              <Button
                style={[a.w_full]}
                label="Login"
                color="negative"
                size="large"
                disabled={isPending}
                onPress={deletePaymentDetails}>
                <ButtonText>
                  <Trans>Delete</Trans>
                </ButtonText>
                {isPending && <ButtonIcon icon={Loader} />}
              </Button>
              {!isPending && (
                <Button
                  style={[a.w_full]}
                  label="Login"
                  color="secondary"
                  size="large"
                  disabled={isPending}
                  onPress={() => dialogControl.close()}>
                  <ButtonText>
                    <Trans>Cancel</Trans>
                  </ButtonText>
                </Button>
              )}
            </View>
          </View>
        </View>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
