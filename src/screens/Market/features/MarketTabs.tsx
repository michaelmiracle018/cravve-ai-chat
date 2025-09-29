import {View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import {FontAwesome5} from '#/constants/icons'
import {
  useMarketSelector,
  useMarketSelectorControls,
} from '../context/marketContext'
import MarketLeftCurrencySelector from './MarketLeftCurrencySelector'
import MarketRIghtCurrencySelector from './MarketRIghtCurrencySelector'

export default function MarketTabs() {
  const {_} = useLingui()
  const t = useTheme()
  const {setMarketTargetCurrency, setMarketTradingCurrency} =
    useMarketSelectorControls()
  const {marketTargetCurrency, marketTradingCurrency} = useMarketSelector()

  const handleMarketSwapCurrency = () => {
    setMarketTradingCurrency(marketTargetCurrency)
    setMarketTargetCurrency(marketTradingCurrency)
  }
  return (
    <>
      <View style={[a.flex_row, a.justify_between, a.align_center, a.px_lg]}>
        <MarketLeftCurrencySelector />
        <Button
          style={[{backgroundColor: t.palette.primary_600}, a.rounded_full]}
          size="large"
          color="secondary"
          label={_(msg`Sign Up`)}
          shape="square"
          onPress={handleMarketSwapCurrency}>
          <FontAwesome5
            name="exchange-alt"
            size={23}
            style={[{color: t.palette.white}]}
          />
        </Button>
        <MarketRIghtCurrencySelector />
      </View>
      <View
        style={[
          {height: 1, backgroundColor: t.palette.contrast_25},
          a.w_full,
          a.mt_lg,
        ]}
      />
    </>
  )
}
