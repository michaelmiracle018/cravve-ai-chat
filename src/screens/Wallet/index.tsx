/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useEffect, useMemo} from 'react'
import {Dimensions, View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useInfiniteQuery} from '@tanstack/react-query'

import useWait from '#/lib/hooks/useWait'
import ScrollableList from '#/view/com/util/ScrollableList'
import {atoms as a, useTheme} from '#/alf'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
import NoItemFound from '#/components/NoItemFound'
import {Skeleton} from '#/components/Skeleton'
import {useAnnouncement} from '#/Announcement/useAnnouncement'
import {FETCH_ALL_TRANSACTION_HISTORY_SMALL_DATA} from '#/query-data/querykeys'
import {getAllTransactionHistory} from '#/services/transaction.history.services'
import {type TransactionsHistoryFlashListProps} from '#/types'
import MarketHeader from '../Market/features/MarketHeader'
import AccountBalance from './features/AccountBalance'
import MoreWrap from './features/MoreWrap'
import RenderTransactionNew from './features/RenderTransactionNew'

export default function Wallet() {
  const t = useTheme()
  const {_} = useLingui()
  const waitValue = useWait(200)
  const {showAnnouncement} = useAnnouncement()

  const {data, isLoading, refetch} = useInfiniteQuery({
    queryKey: [FETCH_ALL_TRANSACTION_HISTORY_SMALL_DATA],
    refetchOnMount: true,
    queryFn: ({pageParam = 1}) =>
      getAllTransactionHistory({
        status: 'SUCCESS',
        limit: 15,
        transactionType: 'DEBIT',
        pageParam,
      }),

    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => {
      if (lastPage?.nextPage !== null) return lastPage?.nextPage
      return null
    },
    enabled: !!waitValue,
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

    const filtered = merged.filter(txn => allowedTypes.has(txn.transactionType))

    // Fetch only the first 7 transactions
    return filtered.slice(0, 7)
  }, [data])

  const renderItemList = useCallback(
    ({item}: {item: TransactionsHistoryFlashListProps | any}) => (
      <RenderTransactionNew {...item} />
    ),
    [transactionHistoryData],
  )

  const AccountBalanceHeader = useCallback(() => {
    return <AccountBalance />
  }, [])

  useRefreshOnFocus(refetch)

  useEffect(() => {
    showAnnouncement()
  }, [showAnnouncement])

  return (
    <>
      <Layout.Screen testID="WalletScreen" style={[t.atoms.bg]}>
        <View>
          <MarketHeader />
        </View>

        <View style={[a.flex_1]}>
          <ScrollableList
            estimatedItemSize={100}
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'accountWallet'}-flatlist` : undefined}
            key={'accountWallet-flatlist'}
            data={transactionHistoryData}
            keyExtractor={item =>
              (item as unknown as TransactionsHistoryFlashListProps)._id
            }
            renderItem={renderItemList}
            ListHeaderComponent={AccountBalanceHeader}
            ListFooterComponent={
              <View style={[a.px_lg]}>
                <MoreWrap />
              </View>
            }
            ListEmptyComponent={
              <View>
                {!isLoading ? (
                  <NoItemFound text={_(msg`No Transaction Found`)} />
                ) : (
                  <View style={[a.gap_lg]}>
                    {[1, 2, 3, 4, 5].map((_, index) => (
                      <View
                        key={index}
                        style={[
                          a.flex_row,
                          a.justify_between,
                          a.align_center,
                          a.px_lg,
                        ]}>
                        <View
                          style={[
                            a.justify_between,
                            a.align_center,
                            a.flex_row,
                            a.gap_sm,
                          ]}>
                          <Skeleton
                            style={{
                              width: 45,
                              height: 45,
                              borderRadius: '100%',
                            }}
                          />
                          <View style={[a.gap_xs]}>
                            <Skeleton style={{width: 100, height: 20}} />
                            <Skeleton style={{width: 100, height: 20}} />
                          </View>
                        </View>
                        <View>
                          <Skeleton style={{width: 100, height: 25}} />
                        </View>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 200,
              minHeight: Dimensions.get('window').height * 1,
            }}
            removeClippedSubviews={true}
          />
        </View>
      </Layout.Screen>
      {/* <PolicyUpdateOverlay /> */}
    </>
  )
}
