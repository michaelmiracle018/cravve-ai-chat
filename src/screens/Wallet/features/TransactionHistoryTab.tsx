import {ScrollView, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {
  useTransactionsHistorySelector,
  useTransactionsHistorySelectorControl,
} from '../context/transactionHistoryContext'

export default function TransactionHistoryTab() {
  const {_} = useLingui()
  const t = useTheme()
  const {setFilterTransactionsHistory, setSelectedFilter} =
    useTransactionsHistorySelectorControl()
  const {selectedFilter} = useTransactionsHistorySelector()

  const transactionStatus = [
    {
      id: 'djdgddhh',
      title: 'SUCCESS',
      transSelect: _(msg`Success`),
      select: `Success`,
    },
    {
      id: 'djdh33',
      title: 'PROCESSING',
      transSelect: _(msg`Processing`),
      select: `Processing`,
    },
    {
      id: 'dee33',
      title: 'FAILED',
      transSelect: _(msg`Failed`),
      select: `Failed`,
    },
  ]
  return (
    <>
      <View style={[a.px_lg]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {transactionStatus.map(({id, title, select, transSelect}) => (
            <Button
              key={id}
              style={[
                a.mx_md,
                a.px_md,
                {
                  backgroundColor:
                    select === selectedFilter
                      ? t.palette.primary_600
                      : t.palette.contrast_25,
                },
              ]}
              label="transactionHistoryTab"
              disabled={select === selectedFilter}
              size="large"
              onPress={() => {
                setFilterTransactionsHistory(title)
                setSelectedFilter(select)
              }}>
              <ButtonText
                style={[
                  a.font_bold,
                  a.text_md,
                  {
                    color:
                      select === selectedFilter
                        ? t.palette.white
                        : t.palette.contrast_900,
                  },
                ]}>
                <Trans>{transSelect}</Trans>
              </ButtonText>
            </Button>
          ))}
        </ScrollView>
      </View>
      <View
        style={[
          a.mt_lg,
          a.border_b,
          a.rounded_xs,
          a.flex_1,
          {borderColor: t.palette.contrast_25, borderWidth: 1},
        ]}
      />
    </>
  )
}
