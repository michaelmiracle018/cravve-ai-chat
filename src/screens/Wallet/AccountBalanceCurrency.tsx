/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo} from 'react'
import {Dimensions, View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useInfiniteQuery} from '@tanstack/react-query'

import {
  type CommonNavigatorParams,
  type NavigationProp,
} from '#/lib/routes/types'
import ScrollableList from '#/view/com/util/ScrollableList'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import * as Layout from '#/components/Layout'
import NoItemFound from '#/components/NoItemFound'
import {Skeleton} from '#/components/Skeleton'
import {FETCH_ALL_TRANSACTION_HISTORY_SPECIFIC_CURRENCY} from '#/query-data/querykeys'
import {getAllTransactionHistoryByCurrency} from '#/services/transaction.history.services'
import {type TransactionsHistoryFlashListProps} from '#/types'
import AccountBalanceCurrencyWalletHeader from './features/AccountBalanceCurrencyWalletHeader'
import RenderTransactionNew from './features/RenderTransactionNew'

export default function AccountBalanceCurrency({
  route,
}: NativeStackScreenProps<
  CommonNavigatorParams,
  'AccountBalanceCurrencyScreen'
>) {
  const {
    flagEmoji,
    currencyShortHand,
    symbol,
    walletType,
    fromWalletId,
    toWalletId,
    accountReference,
    showBalance,
    _id,
    currency,
    currentBalance,
    loginUserID,
    accountType,
    roundFlagURL,
  } = route.params
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()

  const {data, isLoading, refetch} = useInfiniteQuery({
    queryKey: [FETCH_ALL_TRANSACTION_HISTORY_SPECIFIC_CURRENCY, currency],
    refetchOnMount: true,
    queryFn: ({pageParam = 1}) =>
      getAllTransactionHistoryByCurrency({
        status: 'SUCCESS',
        limit: 15,
        transactionType: 'DEBIT',
        currency,
        pageParam,
      }),

    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => {
      if (lastPage?.nextPage !== null) return lastPage?.nextPage
      return null
    },
    enabled: !!currency,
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
    return filtered.slice(0, 10)
  }, [data])

  const renderItemList = useCallback(
    ({item}: {item: TransactionsHistoryFlashListProps | any}) => (
      <RenderTransactionNew {...item} />
    ),
    [transactionHistoryData, currency],
  )

  const onPressBack = () => {
    navigation.goBack()
  }
  useRefreshOnFocus(refetch)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View>
        <BackButtonHeader
          title={_(msg`Wallet`)}
          style={[a.px_md]}
          onPressBack={onPressBack}
        />
      </View>

      <View style={[a.flex_1]}>
        <ScrollableList
          estimatedItemSize={10}
          keyboardShouldPersistTaps="handled"
          testID={true ? `${'accountWallet'}-flatlist` : undefined}
          key={'accountWallet-flatlist'}
          data={transactionHistoryData}
          keyExtractor={item =>
            (item as unknown as TransactionsHistoryFlashListProps)._id
          }
          renderItem={renderItemList}
          ListHeaderComponent={
            <AccountBalanceCurrencyWalletHeader
              flagEmoji={flagEmoji}
              currencyShortHand={currencyShortHand}
              symbol={symbol}
              walletType={walletType}
              fromWalletId={fromWalletId}
              toWalletId={toWalletId}
              accountReference={accountReference}
              showBalance={showBalance}
              _id={_id}
              currency={currency}
              currentBalance={currentBalance}
              loginUserID={loginUserID}
              accountType={accountType}
              roundFlagURL={roundFlagURL}
            />
          }
          ListEmptyComponent={
            <View>
              {!isLoading ? (
                <NoItemFound text={_(msg`No Transaction Found`)} />
              ) : (
                <View style={[a.gap_lg]}>
                  {[1, 2, 3, 4, 5, 6, 7].map((_, index) => (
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
                        <Skeleton style={{width: 100, height: 20}} />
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
          //  scrollEnabled={!transactionHistoryData?.length}
        />
      </View>
    </Layout.Screen>
  )
}
