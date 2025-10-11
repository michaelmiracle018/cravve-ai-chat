import {View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {type Orederprops} from '#/types'

interface Props {
  singleOrderData: Orederprops
  showSingleOrderHistoryCancelOrderMagicModal: () => void
  showSingleOrderHistoryMerchantReleaseFundMagicModal: () => void
  approveCustomerOrder: () => void
}

export default function SingleOrderButtonMerchant({
  singleOrderData,
  showSingleOrderHistoryCancelOrderMagicModal,
  showSingleOrderHistoryMerchantReleaseFundMagicModal,
  approveCustomerOrder,
}: Props) {
  const t = useTheme()
  return (
    <View style={[a.px_lg]}>
      {singleOrderData?.isApproved || singleOrderData?.status === 'APPROVED' ? (
        <View>
          {singleOrderData?.confirmOrderPayment && (
            <View style={[a.mt_2xl, a.align_center, a.gap_md]}>
              <Button
                style={[a.w_full, {backgroundColor: t.palette.primary_600}]}
                label="custome"
                color="primary"
                size="large"
                onPress={showSingleOrderHistoryMerchantReleaseFundMagicModal}>
                <ButtonText>
                  <Trans>Release Funds</Trans>
                </ButtonText>
              </Button>
            </View>
          )}
        </View>
      ) : (
        <View>
          <View>
            <View style={[a.my_2xl, a.flex_row, a.align_center, a.gap_lg]}>
              <Button
                style={[
                  a.flex_1,
                  a.w_full,
                  {backgroundColor: t.palette.primary_600},
                ]}
                label="custome"
                color="primary"
                size="large"
                onPress={approveCustomerOrder}>
                <ButtonText>
                  <Trans>Approve Order</Trans>
                </ButtonText>
              </Button>
              <Button
                style={[a.flex_1, a.w_full]}
                label="custome"
                color="negative"
                size="large"
                onPress={showSingleOrderHistoryCancelOrderMagicModal}>
                <ButtonText>
                  <Trans>Cancel Order</Trans>
                </ButtonText>
              </Button>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}
