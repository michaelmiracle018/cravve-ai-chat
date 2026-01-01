/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useMemo, useRef, useState} from 'react'
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  View,
} from 'react-native'
import uuid from 'react-native-uuid'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useInfiniteQuery, useQueryClient} from '@tanstack/react-query'

import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {useInvisibleCountdown} from '#/lib/hooks/useInvisibleCountdown'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {useTheme} from '#/alf'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
import {ListItem, type ListMethods} from '#/components/ListItem'
import NoItemFound from '#/components/NoItemFound'
import {PolicyUpdateOverlay} from '#/components/PolicyUpdateOverlay'
import RenderFooter from '#/components/RenderFooter'
import {FETCHALLMARKETS} from '#/query-data/querykeys'
import {serviceGetAllCurrencyPairMarket} from '#/services/currencyPair.services'
import {type MarketGetAllCurrencypairInfoProps} from '#/types'
import {useMarketSelector} from './context/marketContext'
import MarketTabs from './features/MarketTabs'
import RenderMarketTrades from './features/RenderMarketTrades'

export default function MarketScreen() {
  const t = useTheme()
  const {_} = useLingui()
  const [isPTRing, setIsPTRing] = useState(false)

  const initialNumToRender = useInitialNumToRender()
  const [countdownId, setCountdownId] = useState(uuid.v4())
  const queryClient = useQueryClient()

  const listRef = useRef<ListMethods>(null)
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

  const {marketTargetCurrency, marketTradingCurrency} = useMarketSelector()
  const tradingCurrency = marketTradingCurrency?.value
  const targetCurrency = marketTargetCurrency?.value

  const {
    data,
    fetchNextPage,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    isError,
    refetch,
  } = useInfiniteQuery({
    queryKey: [FETCHALLMARKETS, {tradingCurrency, targetCurrency}],
    queryFn: ({pageParam = 1}) =>
      serviceGetAllCurrencyPairMarket({
        tradingCurrency,
        targetCurrency,
        pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam: lastPage => {
      if (lastPage?.nextPage !== null) return lastPage?.nextPage
      return null
    },
    enabled: !!tradingCurrency && !!targetCurrency,
  })

  // ? ASSIGN MARKET TO DISPLAY
  const marketData = useMemo(() => {
    if (data) {
      const mergeData = []
      for (let d of data?.pages) {
        mergeData.push(...(d?.data || []))
      }
      return mergeData
    }
  }, [data, targetCurrency, tradingCurrency])

  const onRefresh = useCallback(async () => {
    setIsPTRing(true)
    await refetch()
    setIsPTRing(false)
  }, [refetch])

  const onEndReached = useCallback(async () => {
    if (isFetchingNextPage || !hasNextPage || isError) return
    try {
      await fetchNextPage()
    } catch (err) {
      throw err
    }
  }, [
    targetCurrency,
    tradingCurrency,
    isFetchingNextPage,
    fetchNextPage,
    isError,
    hasNextPage,
  ])
  const renderMarketItem = useCallback(
    ({item}: {item: MarketGetAllCurrencypairInfoProps | any}) => {
      return <RenderMarketTrades {...item} />
    },
    [tradingCurrency, targetCurrency],
  )

  const MarketFooter = useCallback(() => {
    return (
      <RenderFooter
        isLoadingPage={isLoading}
        isFetchingNextPageInfo={isFetchingNextPage}
        hasNextPageInfo={hasNextPage}
        itemLenght={marketData?.length}
      />
    )
  }, [isLoading, isFetchingNextPage, hasNextPage, marketData?.length])

  // * FUNCTION TO INVALIDATE QUERY TO REFETCH NEW DATA
  const handleFinish = async () => {
    setCountdownId(uuid.v4())
    await queryClient.invalidateQueries({queryKey: [FETCHALLMARKETS]})
  }

  // * COUNT DOWN TIMER INVISIBLE HOOK
  useInvisibleCountdown({
    id: countdownId,
    until: 30,
    onFinish: () => {
      handleFinish()
    },
  })

  useRefreshOnFocus(refetch)

  return (
    <>
      <Layout.Screen testID="Markets" style={[t.atoms.bg]}>
        <View>
          <MarketTabs />
        </View>
        <View>
          <ListItem
            ref={listRef}
            onScroll={handleScroll}
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'kkk'}-flatlist` : undefined}
            data={marketData}
            keyExtractor={item =>
              (item as unknown as MarketGetAllCurrencypairInfoProps)?._id
            }
            renderItem={renderMarketItem}
            ListEmptyComponent={
              <View>
                {((!isLoading && !isFetchingNextPage) ||
                  marketData?.length === 0) && (
                  <NoItemFound text={_(msg`No market Found`)} />
                )}
              </View>
            }
            ListFooterComponent={MarketFooter}
            refreshing={isPTRing}
            onRefresh={onRefresh}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 200,
              // minHeight: Dimensions.get('window').height * 1,
            }}
            onEndReached={onEndReached}
            onEndReachedThreshold={1}
            removeClippedSubviews={true}
            initialNumToRender={initialNumToRender}
          />
          {showScrollToTop && (
            <LoadLatestBtn
              onPress={scrollToTop}
              label={_(msg`Load new posts`)}
              showIndicator={true}
              additionalBottomInset={150}
            />
          )}
        </View>
        <PolicyUpdateOverlay />
      </Layout.Screen>
    </>
  )
}
