import {View, type ViewStyle} from 'react-native'

import {atoms as a} from '#/alf'
import {Skeleton} from '#/components/Skeleton'
import {Text} from '#/components/Typography'
import {addCommas} from '#/utils/addCommas'

type MarketPaymentInfoProps = {
  calculatedAmountInfo: boolean
  isLoading: boolean
  title: string
  amount: number
  currency: string
  containerStyle?: ViewStyle | any
}
export default function MarketOrderPaymentInfo({
  title,
  currency,
  isLoading,
  containerStyle,
  amount,
  calculatedAmountInfo,
}: MarketPaymentInfoProps) {
  return (
    <View style={[a.mt_lg, containerStyle]}>
      <View style={[a.flex_row, a.align_center, a.justify_between]}>
        <Text style={[a.font_medium]}>{title}</Text>

        <View>
          {!calculatedAmountInfo ? (
            <>
              {isLoading ? (
                <Skeleton style={[{width: 70, height: 13}]} />
              ) : (
                <Text style={[a.font_bold]}>0.00</Text>
              )}
            </>
          ) : (
            <>
              {isLoading ? (
                <Skeleton style={[{width: 70, height: 12}]} />
              ) : (
                <Text style={[a.font_bold]}>
                  {addCommas(amount)} {currency}
                </Text>
              )}
            </>
          )}
        </View>
      </View>
    </View>
  )
}
