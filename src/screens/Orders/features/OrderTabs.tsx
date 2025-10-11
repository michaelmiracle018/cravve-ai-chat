import {useMemo} from 'react'
import {ScrollView, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'

import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonText} from '#/components/Button'
import {useAuthStore} from '#/stores/authStore'
import {
  useOrderHistorySelector,
  useOrderHistorySelectorControl,
} from '../context/orderHistoryContext'

export default function OrderTab() {
  const {_} = useLingui()
  const t = useTheme()
  const {setFilterOrderHistory, setSelectedFilter} =
    useOrderHistorySelectorControl()
  const {selectedFilter} = useOrderHistorySelector()
  const {getUserAccountType} = useAuthStore()

  const filterOrderStatus = [
    {
      id: 'dee826663',
      title: 'ALL',
      transSelect: _(msg`All`),
      select: `All`,
    },
    {
      id: 'djdgddhh',
      title: 'SUCCESS',
      transSelect: _(msg`Success`),
      select: `Success`,
    },
    {
      id: 'dlkk933',
      title: 'PENDING',
      transSelect: _(msg`Pending`),
      select: `Pending`,
    },
    {
      id: 'dee893',
      title: 'APPROVED',
      transSelect: _(msg`Approved`),
      select: `Approved`,
    },

    {
      id: 'djdh33',
      title: 'PROCESSING',
      transSelect: _(msg`Processing`),
      select: `Processing`,
    },

    {
      id: 'did03',
      title: 'to_approved',
      transSelect: _(msg`Order to approve`),
      select: `Order to approve`,
      state: 'business',
    },
    {
      id: 'dee33',
      title: 'FAILED',
      transSelect: _(msg`Failed`),
      select: `Failed`,
    },
  ]

  const filterStatusIndividual = useMemo(() => {
    return filterOrderStatus.filter(item => item.state !== 'business')
    /* eslint-disable react-hooks/exhaustive-deps */
  }, [])
  const mapFilterData = useMemo(() => {
    return getUserAccountType?.accountType === 'BUSINESS'
      ? filterOrderStatus
      : filterStatusIndividual
    /* eslint-disable react-hooks/exhaustive-deps */
  }, [])
  return (
    <>
      <View style={[a.px_lg]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {mapFilterData.map(({id, title, select, transSelect}) => (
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
                setFilterOrderHistory(title)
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
