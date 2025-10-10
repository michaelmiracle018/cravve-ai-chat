/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useMemo, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useInfiniteQuery} from '@tanstack/react-query'

// import {useNavigation} from '@react-navigation/native'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
// import {type NavigationProp} from '#/lib/routes/types'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {useTheme} from '#/alf'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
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
  // const navigation = useNavigation<NavigationProp>()

  const t = useTheme()
  const {_} = useLingui()
  const setMinimalShellMode = useSetMinimalShellMode()

  const scrollElRef = useRef<ListMethods>(null)
  const headerOffset = useHeaderOffset()
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const initialNumToRender = useInitialNumToRender()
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

  const {marketTargetCurrency, marketTradingCurrency} = useMarketSelector()
  const tradingCurrency = marketTradingCurrency?.value
  const targetCurrency = marketTargetCurrency?.value
  // const openLink = useOpenLink()

  const {
    data,
    fetchNextPage,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    isError,
    isRefetching,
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

  // ? REFRESH MARKET
  async function onRefresh() {
    await refetch()
  }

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

  // const MarketTabHeader = useCallback(() => {
  //   return (
  //     <>
  //       <View style={[a.px_md]}>
  //         <Admonition type="warning">
  //           <Trans>
  //             Complete identity verification to access all services.
  //           </Trans>
  //         </Admonition>
  //         <View style={[a.mt_lg]}>
  //           <MarketTabs />
  //         </View>
  //       </View>
  //     </>
  //   )
  // }, [])

  useRefreshOnFocus(refetch)

  return (
    <>
      <Layout.Screen testID="Markets" style={[t.atoms.bg]}>
        <View>
          <View>
            <View>
              <MarketTabs />
            </View>
          </View>
          <List
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'kkk'}-flatlist` : undefined}
            ref={scrollElRef}
            data={marketData}
            keyExtractor={item =>
              (item as unknown as MarketGetAllCurrencypairInfoProps)._id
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
            refreshing={isRefetching}
            onRefresh={onRefresh}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 150,
              minHeight: Dimensions.get('window').height * 1,
            }}
            onScrolledDownChange={setIsScrolledDown}
            onEndReached={onEndReached}
            onEndReachedThreshold={2} // number of posts left to trigger load more
            removeClippedSubviews={true}
            initialNumToRender={initialNumToRender}
            windowSize={9}
            maxToRenderPerBatch={isIOS ? 5 : 1}
            updateCellsBatchingPeriod={40}
          />
          {isScrolledDown && (
            <LoadLatestBtn
              onPress={onPressLoadLatest}
              label={_(msg`Load new posts`)}
              showIndicator={true}
              additionalBottomInset={200}
            />
          )}
        </View>
      </Layout.Screen>
      <PolicyUpdateOverlay />
    </>
  )
}
