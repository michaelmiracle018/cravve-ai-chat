import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useMutation, useQueryClient} from '@tanstack/react-query'

import {atoms as a} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {useDetachModalControls} from '#/context/DetachModal'
import {AllPAYMENTDETAILS} from '#/query-data/querykeys'
import {serviceDeletePaymentDetails} from '#/services/payment.services'
import ModalInner from '../ModalInner'
import {ModalSheetScrollView} from '../ModalsExport'

export const snapPoints = ['50%']
export const enablePanDownToClose = true
export const deactivateBackDrop = false
export const detach = false
export const bottomInset = 0
export const marginHorizontal = 0
export const enableDynamicSizing = true

interface Props {
  id: string
  accountName: string
  accountNumber: string
  bankName: string
  currency: string
}

export function Component({id, accountName, accountNumber, currency}: Props) {
  const queryClient = useQueryClient()
  const {closeDetachModal} = useDetachModalControls()
  const {_} = useLingui()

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
      closeDetachModal()
    },
    onError: () => {
      closeDetachModal()
    },
  })

  // * DELETING A PAYMENT DETAILS
  const deletePaymentDetails = async () => {
    mutate(id)
  }

  return (
    <ModalSheetScrollView>
      <ModalInner>
        <View>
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
                  onPress={closeDetachModal}>
                  <ButtonText>
                    <Trans>Cancel</Trans>
                  </ButtonText>
                </Button>
              )}
            </View>
          </View>
        </View>
      </ModalInner>
    </ModalSheetScrollView>
  )
}
