/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useState} from 'react'
import {View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useInfiniteQuery} from '@tanstack/react-query'

import ScrollableList from '#/view/com/util/ScrollableList'
import {atoms as a, useTheme} from '#/alf'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
import NoItemFound from '#/components/NoItemFound'
import RenderFooter from '#/components/RenderFooter'
import {FETCH_ALL_ORDERS} from '#/query-data/querykeys'
import {getAllOrderHistory} from '#/services/order.services'
import {type Orederprops} from '#/types'
import {useOrderHistorySelector} from './context/orderHistoryContext'
import OrderTab from './features/OrderTabs'
import RenderOrderLists from './features/RenderOrderLists'

export default function Orders() {
  const t = useTheme()
  const {_} = useLingui()
  const [isPTRing, setIsPTRing] = useState(false)

  const {filterOrderHistory: selectedFilter} = useOrderHistorySelector()

  const {
    data,
    fetchNextPage,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    isError,
    refetch,
  } = useInfiniteQuery({
    queryKey: [FETCH_ALL_ORDERS, selectedFilter],
    refetchOnMount: true,
    queryFn: ({pageParam = 1}) =>
      getAllOrderHistory({
        status:
          selectedFilter === 'to_approved'
            ? 'PENDING'
            : selectedFilter === 'ALL'
              ? ''
              : selectedFilter,

        pageParam,
      }),

    initialPageParam: 1,
    getNextPageParam: lastPage => {
      if (lastPage?.nextPage !== null) return lastPage?.nextPage
      return null
    },
    enabled: !!selectedFilter,
  })

  const LoadMoreOrders = useCallback(async () => {
    if (isFetchingNextPage || !hasNextPage || isError) return
    try {
      await fetchNextPage()
    } catch (err) {
      throw err
    }
  }, [selectedFilter, isFetchingNextPage, fetchNextPage, isError, hasNextPage])

  const orderData = useMemo(() => {
    if (data) {
      const mergeData = []
      for (let d of data.pages) {
        mergeData.push(...(d.data || []))
      }
      return mergeData
    }
  }, [data, selectedFilter])

  const renderItemList = useCallback(
    ({item}: {item: Orederprops | any}) => <RenderOrderLists {...item} />,
    [selectedFilter, orderData],
  )

  const onRefresh = useCallback(async () => {
    setIsPTRing(true)
    await refetch()
    setIsPTRing(false)
  }, [refetch])
  useRefreshOnFocus(refetch)

  const MarketFooter = useCallback(() => {
    return (
      <RenderFooter
        isLoadingPage={isLoading}
        isFetchingNextPageInfo={isFetchingNextPage}
        itemLenght={orderData?.length}
        hasNextPageInfo={hasNextPage}
      />
    )
  }, [isLoading, isFetchingNextPage, hasNextPage, orderData?.length])

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View>
        <OrderTab />
      </View>
      <View style={[a.flex_1]}>
        <ScrollableList
          getItemType={(item, idx) => (idx < 7 ? idx : item.type)}
          drawDistance={200}
          estimatedItemSize={100}
          keyboardShouldPersistTaps="handled"
          testID={true ? `${'orders'}-flatlist` : undefined}
          data={orderData}
          keyExtractor={item => (item as unknown as Orederprops)._id}
          renderItem={renderItemList}
          ListFooterComponent={MarketFooter}
          refreshing={isPTRing}
          onRefresh={onRefresh}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            {
              paddingBottom: 170,
              // minHeight: Dimensions.get('window').height
            },
          ]}
          ListEmptyComponent={
            <View>
              {((!isFetchingNextPage && !isLoading) ||
                orderData?.length === 0) && (
                <NoItemFound text={_(msg`No Order Found`)} />
              )}
            </View>
          }
          onEndReached={LoadMoreOrders}
          onEndReachedThreshold={2} // number of posts left to trigger load more
          removeClippedSubviews={true}
          scrollEnabled={!isFetchingNextPage}
        />
      </View>
    </Layout.Screen>
  )
}
