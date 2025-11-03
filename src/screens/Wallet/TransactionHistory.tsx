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
import {atoms as a, ios, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
import NoItemFound from '#/components/NoItemFound'
import RenderFooter from '#/components/RenderFooter'
import {FETCH_ALL_TRANSACTION_HISTORY} from '#/query-data/querykeys'
import {getAllTransactionHistory} from '#/services/transaction.history.services'
import {type TransactionsHistoryFlashListProps} from '#/types'
import {useTransactionsHistorySelector} from './context/transactionHistoryContext'
import RenderTransactionNew from './features/RenderTransactionNew'
import TransactionHistoryTab from './features/TransactionHistoryTab'

export default function TransactionHistory() {
  const t = useTheme()
  const {_} = useLingui()
  const {filterTransactionsHistory} = useTransactionsHistorySelector()
  const [isPTRing, setIsPTRing] = useState(false)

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

  const {
    data,
    fetchNextPage,
    isLoading,
    hasNextPage,
    isFetchingNextPage,
    isError,
    refetch,
  } = useInfiniteQuery({
    queryKey: [FETCH_ALL_TRANSACTION_HISTORY, {filterTransactionsHistory}],
    refetchOnMount: true,
    queryFn: ({pageParam = 1}) =>
      getAllTransactionHistory({
        status: filterTransactionsHistory,
        limit: 15,
        transactionType: '',
        pageParam,
      }),

    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => {
      if (lastPage?.nextPage !== null) return lastPage?.nextPage
      return null
    },
    enabled: !!filterTransactionsHistory,
  })

  const allowedTypes = new Set([
    'CREDIT',
    'DEBIT',
    'SWAP-DEBIT',
    'SWAP-CREDIT',
    'REFUND',
  ])

  const transactionHistoryData = useMemo(() => {
    if (!data) return []

    const merged = data.pages.flatMap(page => page?.data || [])

    return merged.filter(txn => allowedTypes.has(txn.transactionType))
  }, [data?.pages, filterTransactionsHistory])

  const renderItemList = useCallback(
    ({item}: {item: TransactionsHistoryFlashListProps | any}) => (
      <RenderTransactionNew {...item} />
    ),
    [filterTransactionsHistory, transactionHistoryData],
  )

  const onRefresh = useCallback(async () => {
    setIsPTRing(true)
    await refetch()
    setIsPTRing(false)
  }, [refetch])

  const LoadMoreTransaction = useCallback(async () => {
    if (isFetchingNextPage || !hasNextPage || isError) return
    try {
      await fetchNextPage()
    } catch (err) {
      throw err
    }
  }, [
    filterTransactionsHistory,
    isFetchingNextPage,
    fetchNextPage,
    isError,
    hasNextPage,
  ])

  const MarketFooter = useCallback(() => {
    return (
      <RenderFooter
        isLoadingPage={isLoading}
        isFetchingNextPageInfo={isFetchingNextPage}
        hasNextPageInfo={hasNextPage}
        itemLenght={transactionHistoryData?.length}
      />
    )
  }, [
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    transactionHistoryData?.length,
  ])

  useRefreshOnFocus(refetch)

  return (
    <>
      <Layout.Screen testID="transaction" style={[t.atoms.bg, a.flex_1]}>
        <BackButtonHeader
          title={_(msg`Transactions`)}
          style={[a.px_md, a.mb_lg]}
        />

        <View>
          <TransactionHistoryTab />
        </View>
        <View style={[a.flex_1]}>
          <List
            ref={scrollElRef}
            key={filterTransactionsHistory}
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'transaction'}-flatlist` : undefined}
            data={transactionHistoryData}
            keyExtractor={item =>
              (item as unknown as TransactionsHistoryFlashListProps)._id
            }
            renderItem={renderItemList}
            ListFooterComponent={MarketFooter}
            ListEmptyComponent={
              <View>
                {!isFetchingNextPage && !isLoading && (
                  <NoItemFound text={_(msg`No Transaction Found`)} />
                )}
              </View>
            }
            refreshing={isPTRing}
            onRefresh={onRefresh}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              {
                paddingBottom: 190,
                // minHeight: Dimensions.get('window').height * 1,
              },
            ]}
            onEndReached={LoadMoreTransaction}
            onEndReachedThreshold={0.2}
            removeClippedSubviews={true}
            scrollEnabled={!isFetchingNextPage}
            onScrolledDownChange={setIsScrolledDown}
            initialNumToRender={initialNumToRender}
            windowSize={9}
            maxToRenderPerBatch={isIOS ? 5 : 1}
            updateCellsBatchingPeriod={40}
            progressViewOffset={ios(0)}
          />
          {isScrolledDown && (
            <LoadLatestBtn
              onPress={onPressLoadLatest}
              label={_(msg`Load new posts`)}
              showIndicator={true}
              additionalBottomInset={150}
            />
          )}
        </View>
      </Layout.Screen>
    </>
  )
}
