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

  useRefreshOnFocus(refetch)

  return (
    <>
      <Layout.Screen testID="Markets" style={[t.atoms.bg]}>
        <View>
          <MarketTabs />
        </View>
        <View style={[a.flex_1]}>
          <ScrollableList
            estimatedItemSize={60}
            getItemType={(item, idx) => (idx < 7 ? idx : item.type)}
            drawDistance={200}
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
            onEndReachedThreshold={2} // number of posts left to trigger load more
            removeClippedSubviews={true}
          />
        </View>
      </Layout.Screen>
    </>
  )
}
