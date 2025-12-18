/* eslint-disable react-hooks/exhaustive-deps */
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
import cryptoList from '../../../../assets/cryptoList.json'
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
  const combinedList = useMemo(() => {
    const listCountries = countriesJson
      .filter(item => item.isActive)
      .map(item => ({
        label: `${item.currencyShortHand}`,
        value: item?.currencyShortHand,
        isFlag: true,
        id: item?.phoneCode,
        isCrypto: false,
        name: item?.name,
        flagImg: item?.roundFlagURL,
      }))

    return [...listCountries, ...cryptoList]
  }, [])

  useEffect(() => {
    const data = combinedList.find(a => a.value === 'GHS') // find is simpler

    if (!data) return // safety check if NGN not found

    // keep the full structure and ensure id is a string to satisfy Currency type
    const newData = {
      label: data.label,
      value: data.value,
      isFlag: data.isFlag,
      id: data.id,
      isCrypto: data.isCrypto,
      name: data.name,
      flagImg: data.flagImg,
    }

    setQuoteTargetCurrency(newData)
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
        options={combinedList}
        dropdownStyle={{
          minWidth: 115,
          maxHeight: 50,
          height: 47,
          paddingLeft: 5,
          paddingTop: 9,
          borderRadius: 7,
        }}
        labelStyle={[
          a.text_sm,
          a.font_bold,
          t.atoms.text_contrast_medium,
          {
            paddingBottom: 7,
          },
        ]}
        dropdownIconStyle={{top: 9, right: 2}}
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
