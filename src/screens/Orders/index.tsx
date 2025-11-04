/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useRef, useState} from 'react'
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  View,
} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useInfiniteQuery} from '@tanstack/react-query'

import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {isIOS} from '#/platform/detection'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {useTheme} from '#/alf'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
import {ListItem, type ListMethods} from '#/components/ListItem'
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
  const initialNumToRender = useInitialNumToRender()
  const {filterOrderHistory: selectedFilter} = useOrderHistorySelector()
  const listRef = useRef<ListMethods>(null)
  // State to track if we should show the button
  const [showScrollToTop, setShowScrollToTop] = useState(false)

  const scrollToTop = () => {
    if (listRef.current) {
      listRef.current.scrollToOffset({offset: 0, animated: true})
    }
  }

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollY = event.nativeEvent.contentOffset.y
    const SCROLL_THRESHOLD = 300 // Show button after scrolling down 300 points

    if (scrollY > SCROLL_THRESHOLD && !showScrollToTop) {
      setShowScrollToTop(true)
    } else if (scrollY <= SCROLL_THRESHOLD && showScrollToTop) {
      setShowScrollToTop(false)
    }
  }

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
      <ListItem
        ref={listRef}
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
        onScroll={handleScroll}
        onEndReached={LoadMoreOrders}
        removeClippedSubviews={true}
        scrollEnabled={!isFetchingNextPage}
        initialNumToRender={initialNumToRender}
        windowSize={9}
        maxToRenderPerBatch={isIOS ? 5 : 1}
        updateCellsBatchingPeriod={40}
      />
      {showScrollToTop && (
        <LoadLatestBtn
          onPress={scrollToTop}
          label={_(msg`Load new posts`)}
          showIndicator={true}
          additionalBottomInset={100}
        />
      )}
    </Layout.Screen>
  )
}
