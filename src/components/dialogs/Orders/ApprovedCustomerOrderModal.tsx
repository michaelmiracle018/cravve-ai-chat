import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {
  type QueryObserverResult,
  type RefetchOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import {atoms as a} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import {Loader} from '#/components/Loader'
import * as toast from '#/components/Toast'
import {Text} from '#/components/Typography'
import {FETCH_ALL_ORDERS} from '#/query-data/querykeys'
import {approveOrder} from '#/services/order.services'
import {type Orederprops} from '#/types'

interface Props {
  dialogControl: Dialog.DialogControlProps
  refetchSingleOrder: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<any, Error>>
  id: string
  singleOrderData: Orederprops
}

export default function ApprovedCustomerOrderModal({
  dialogControl,
  refetchSingleOrder,
  id,
}: Props) {
  const {_} = useLingui()
  const queryClient = useQueryClient()

  // ? APPROVED ORDER
  const {mutate, isPending: isLoadingApproval} = useMutation({
    mutationFn: (value: string | any) => approveOrder(value),
    onSuccess: async () => {
      await refetchSingleOrder()
      queryClient.invalidateQueries({
        queryKey: [FETCH_ALL_ORDERS],
      })
      toast.show(_(msg`Order approved successfully`), {type: 'success'})
      dialogControl.close()
    },
    onError: () => {
      dialogControl.close()
    },
  })

  // ? HANDLE APPROVE ORDER FOR MERCHANT
  async function approveCustomerOrder() {
    mutate({orderId: id})
  }
  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <Text style={[a.font_bold, a.text_lg]}>
            <Trans>Approved Order</Trans>
          </Text>
          <Text style={[a.text_sm, a.mt_sm]}>
            <Trans>
              Are you sure you want to approve this particular order?
            </Trans>
          </Text>
          <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
            <Button
              style={[a.w_full]}
              label="Login"
              color="primary"
              size="large"
              disabled={isLoadingApproval}
              onPress={approveCustomerOrder}>
              <ButtonText>
                <Trans>Approve</Trans>
              </ButtonText>
              {isLoadingApproval && <ButtonIcon icon={Loader} />}
            </Button>
            {!isLoadingApproval && (
              <Button
                style={[a.w_full, a.mt_sm]}
                label="Login"
                color="secondary"
                size="large"
                disabled={isLoadingApproval}
                onPress={() => dialogControl.close()}>
                <ButtonText>
                  <Trans>Cancel</Trans>
                </ButtonText>
              </Button>
            )}
          </View>
        </View>
        <Dialog.Close />
      </Dialog.ScrollableInner>
    </Dialog.Outer>
  )
}
