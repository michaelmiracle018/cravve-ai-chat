import {View} from 'react-native'
import {Trans} from '@lingui/macro'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {type Orederprops} from '#/types'

interface Props {
  singleOrderData: Orederprops
  handleChooseOrderpaymentSourceCustomer: () => void
  showSingleOrderHistoryCancelOrderMagicModal: () => void
}

export default function SingleOrderButtonCustomer({
  singleOrderData,
  handleChooseOrderpaymentSourceCustomer,
  showSingleOrderHistoryCancelOrderMagicModal,
}: Props) {
  const t = useTheme()
  return (
    <View>
      {singleOrderData?.isApproved && (
        <View>
          {!singleOrderData?.confirmOrderPayment && (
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
                  onPress={handleChooseOrderpaymentSourceCustomer}>
                  <ButtonText>
                    <Trans>Make Payment</Trans>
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
          )}
        </View>
      )}
    </View>
  )
}
