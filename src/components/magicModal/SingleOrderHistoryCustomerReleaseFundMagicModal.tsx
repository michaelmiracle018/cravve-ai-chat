import {View} from 'react-native'
import {Trans} from '@lingui/macro'
import {
  type QueryObserverResult,
  type RefetchOptions,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import {
  useOrderHistorySelector,
  useOrderHistorySelectorControl,
} from '#/screens/Orders/context/orderHistoryContext'
import {atoms as a} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {Loader} from '#/components/Loader'
import {usePinLock} from '#/components/pin/usePinLock'
import {Text} from '#/components/Typography'
import {ACCOUNT_BALANCES} from '#/query-data/querykeys'
import {confirmOrderPayment} from '#/services/order.services'
import {type Orederprops} from '#/types'
import {useMagicModal} from './components/MagicModalProvider'
import MagicModalInner from './MagicModalInner'

interface Props {
  //   dialogControl: Dialog.DialogControlProps
  refetchSingleOrder: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<any, Error>>
  id: string
  singleOrderData: Orederprops
}

export default function SingleOrderHistoryCustomerReleaseFundMagicModal({
  id,
  refetchSingleOrder,
}: Props) {
  const {hide} = useMagicModal()
  const queryClient = useQueryClient()
  const {showPinLock} = usePinLock()
  const {selectPaymentSource} = useOrderHistorySelector()
  const {setSelectPaymentSource} = useOrderHistorySelectorControl()

  // ? CONFIRM ORDER
  const {
    mutate: mutateConfirmOrderPayment,
    isPending: isLoadingConfirmOrderPayment,
  } = useMutation({
    mutationFn: (value: {
      paymentSource: string
      orderId: string
      pins: string
    }) => confirmOrderPayment(value),
    onSuccess: async () => {
      hide()
      setSelectPaymentSource('')
      await queryClient.invalidateQueries({
        queryKey: [ACCOUNT_BALANCES],
      })
      refetchSingleOrder()
    },
    onError: () => {
      hide()
      setSelectPaymentSource('')
    },
  })

  async function verifyUser() {
    const pin = await showPinLock()
    if (pin) {
      mutateConfirmOrderPayment({
        orderId: id,
        paymentSource: selectPaymentSource,
        pins: pin,
      })
    } else {
      return
    }
  }

  return (
    <MagicModalInner>
      <View>
        <Text style={[a.font_bold, a.text_lg]}>
          <Trans>Release Funds</Trans>
        </Text>

        <View style={[a.mt_md]}>
          <Text style={[a.mt_xs, a.text_md]}>
            <Trans>By clicking</Trans>{' '}
            <Text style={[a.font_bold, a.text_md]}>
              <Trans>Proceed</Trans>
            </Text>{' '}
            you've agreed that you want to transfer funds from your app wallet.
          </Text>
        </View>

        <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
          <Button
            style={[a.w_full]}
            label="Login"
            color="primary"
            size="large"
            disabled={isLoadingConfirmOrderPayment}
            onPress={verifyUser}>
            <ButtonText>
              <Trans>Proceed</Trans>
            </ButtonText>
            {isLoadingConfirmOrderPayment && <ButtonIcon icon={Loader} />}
          </Button>
          {!isLoadingConfirmOrderPayment && (
            <Button
              style={[a.w_full, a.mt_sm]}
              label="Login"
              color="secondary"
              size="large"
              disabled={isLoadingConfirmOrderPayment}
              onPress={() => hide()}>
              <ButtonText>
                <Trans>Cancel</Trans>
              </ButtonText>
            </Button>
          )}
        </View>
      </View>
    </MagicModalInner>
  )
}
