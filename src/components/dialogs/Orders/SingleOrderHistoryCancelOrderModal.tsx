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
import {FETCH_SINGLE_ORDER} from '#/query-data/querykeys'
import {cancelOrder} from '#/services/order.services'

interface Props {
  dialogControl: Dialog.DialogControlProps
  refetchSingleOrder: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<any, Error>>
  id: string
}

export default function SingleOrderHistoryCancelOrderModal({
  dialogControl,
  refetchSingleOrder,
  id,
}: Props) {
  const {_} = useLingui()
  const queryClient = useQueryClient()

  // ? CANCELLED ORDER FOR MERCHANT
  const {mutate: mutateCancelOrder, isPending: isCancellingOrder} = useMutation(
    {
      mutationFn: (value: string | any) => cancelOrder(value),
      onSuccess: async () => {
        queryClient.invalidateQueries({
          queryKey: [FETCH_SINGLE_ORDER, id],
        })
        dialogControl.close()
        await refetchSingleOrder()
        toast.show(_(msg`Order cancelled successfully`), {type: 'success'})
      },
      onError: () => {},
    },
  )

  // ? HANDLE CANCELLED ORDER
  function handleCancelOrder() {
    mutateCancelOrder({orderId: id})
  }

  return (
    <Dialog.Outer control={dialogControl}>
      <Dialog.Handle />
      <Dialog.ScrollableInner label={_(msg` user infor`)}>
        <View>
          <Text style={[a.font_bold, a.text_lg]}>
            <Trans>Cancel Order</Trans>
          </Text>
          <Text style={[a.text_sm, a.mt_sm]}>
            <Trans>
              Are you sure you want to cancel this particular order?
            </Trans>
          </Text>
          <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
            <Button
              style={[a.w_full]}
              label="Login"
              color="negative_subtle"
              size="large"
              disabled={isCancellingOrder}
              onPress={handleCancelOrder}>
              <ButtonText>
                <Trans>Proceed</Trans>
              </ButtonText>
              {isCancellingOrder && <ButtonIcon icon={Loader} />}
            </Button>
            {!isCancellingOrder && (
              <Button
                style={[a.w_full, a.mt_sm]}
                label="Login"
                color="secondary"
                size="large"
                disabled={isCancellingOrder}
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
