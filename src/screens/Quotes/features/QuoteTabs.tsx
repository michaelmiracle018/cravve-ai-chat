import {View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import {FontAwesome5} from '#/constants/icons'
import {
  useQuoteSelector,
  useQuoteSelectorControls,
} from '../context/quoteTabContext'
import QuoteLeftCurrencySelector from './QuoteLeftCurrencySelector'
import QuoteRIghtCurrencySelector from './QuoteRIghtCurrencySelector'

export default function QuoteTabs() {
  const {_} = useLingui()
  const t = useTheme()
  const {setQuoteTradingCurrency, setQuoteTargetCurrency} =
    useQuoteSelectorControls()
  const {quoteTargetCurrency, quoteTradingCurrency} = useQuoteSelector()

  const handleMarketSwapCurrency = () => {
    setQuoteTradingCurrency(quoteTargetCurrency)
    setQuoteTargetCurrency(quoteTradingCurrency)
  }
  return (
    <>
      <View style={[a.flex_row, a.justify_between, a.align_center]}>
        <QuoteLeftCurrencySelector />
        <Button
          style={[{backgroundColor: t.palette.primary_600}, a.rounded_full]}
          size="large"
          color="secondary"
          label={_(msg`quote tabs`)}
          shape="square"
          onPress={handleMarketSwapCurrency}>
          <FontAwesome5
            name="exchange-alt"
            size={23}
            style={[{color: t.palette.white}]}
          />
        </Button>
        <QuoteRIghtCurrencySelector />
      </View>
    </>
  )
}
