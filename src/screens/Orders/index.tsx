/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useRef, useState} from 'react'
import {View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useInfiniteQuery} from '@tanstack/react-query'

import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {ios, useTheme} from '#/alf'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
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
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const initialNumToRender = useInitialNumToRender()
  const headerOffset = useHeaderOffset()
  const setMinimalShellMode = useSetMinimalShellMode()
  const [isPTRing, setIsPTRing] = useState(false)

  const scrollElRef = useRef<ListMethods>(null)

  const scrollToTop = useCallback(() => {
    scrollElRef.current?.scrollToOffset({
      animated: isNative,
      offset: -headerOffset,
    })
    setMinimalShellMode(false)
  }, [headerOffset, setMinimalShellMode])
  const onPressLoadLatest = useCallback(() => {
    scrollToTop()
  }, [scrollToTop])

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
      <View>
        <List
          keyboardShouldPersistTaps="handled"
          testID={true ? `${'orders'}-flatlist` : undefined}
          ref={scrollElRef}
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
              // minHeight: Dimensions.get('window').height * 1,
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
          onScrolledDownChange={setIsScrolledDown}
          onEndReached={LoadMoreOrders}
          onEndReachedThreshold={2} // number of posts left to trigger load more
          removeClippedSubviews={true}
          initialNumToRender={initialNumToRender}
          windowSize={9}
          // headerOffset={headerOffset}
          maxToRenderPerBatch={isIOS ? 5 : 1}
          updateCellsBatchingPeriod={40}
          scrollEnabled={!isFetchingNextPage}
          progressViewOffset={ios(0)}
        />
        {isScrolledDown && (
          <LoadLatestBtn
            onPress={onPressLoadLatest}
            label={_(msg`Load new posts`)}
            showIndicator={true}
            additionalBottomInset={170}
          />
        )}
      </View>
    </Layout.Screen>
  )
}
