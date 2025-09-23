import {useEffect, useMemo, useRef} from 'react'
import {View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import DropDownHeader from '#/components/DropDownHeader'
import {type DropdownSelectHandle} from '#/components/dropDownSelect/types/index.types'
import {TimesLarge_Stroke2_Corner0_Rounded as CloseIcon} from '#/components/icons/Times'
import MarketSelect from '#/components/MarketSelect/DropDownSelector/MarketSelect'
import countriesJson from '../../../../assets/countries/countries.json'
import {
  type Currency,
  useQuoteSelector,
  useQuoteSelectorControls,
} from '../context/quoteTabContext'

export default function QuoteRIghtCurrencySelector() {
  const refModal = useRef<DropdownSelectHandle | null>(null)
  const {_} = useLingui()
  const t = useTheme()
  const {quoteTargetCurrency} = useQuoteSelector()
  const {setQuoteTargetCurrency} = useQuoteSelectorControls()
  const listCountries = useMemo(() => {
    return countriesJson.reduce(
      (acc, item) => {
        if (!item.isActive) return acc
        acc.push({
          label: `${item.name} - ${item.currencyShortHand}`,
          value: item.currencyShortHand,
          flag: item.flagEmoji,
          id: item.phoneCode,
        })
        return acc
      },
      [] as {
        label: string
        value: string
        flag: string
        id: number
      }[],
    )
  }, [])

  useEffect(() => {
    const found = listCountries.find(item => item.value === 'GHS')
    if (found) {
      const newData = {
        label: found.label,
        value: found.value,
        flag: found.flag,
        id: found.id,
      }
      setQuoteTargetCurrency(newData)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <View>
      <MarketSelect
        selectedValue={quoteTargetCurrency}
        onValueChange={(value: Currency) => {
          setQuoteTargetCurrency(value)
        }}
        placeholder={_(msg`-----`)}
        canUnSelect={false}
        // label={}
        options={listCountries}
        dropdownStyle={{
          minWidth: 100,

          paddingLeft: 7,
        }}
        labelStyle={[
          a.text_sm,
          a.font_bold,
          t.atoms.text_contrast_medium,
          {
            paddingBottom: 7,
          },
        ]}
        dropdownIconStyle={{top: 15, right: 8}}
        primaryColor={t.palette.positive_300}
        // isSearchable
        placeholderStyle={[
          {
            color: t.palette.contrast_500,
          },
          a.text_lg,
        ]}
        ref={refModal}
        modalOptionsContainerStyle={{maxHeight: '88%'}}
        listHeaderComponent={
          <DropDownHeader>
            <View style={[a.justify_end, a.align_end]}>
              <Button
                label={_(msg`Close`)}
                onPress={() => refModal.current?.close()}
                size="small"
                variant="ghost"
                color="secondary"
                shape="round">
                <ButtonIcon icon={CloseIcon} />
              </Button>
            </View>
          </DropDownHeader>
        }
      />
    </View>
  )
}
