/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {type NativeStackScreenProps} from '@react-navigation/native-stack'
import {useInfiniteQuery} from '@tanstack/react-query'

import {HITSLOP_30} from '#/lib/constants'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type CommonNavigatorParams} from '#/lib/routes/types'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import * as Layout from '#/components/Layout'
import NoItemFound from '#/components/NoItemFound'
import {Skeleton} from '#/components/Skeleton'
import {Text} from '#/components/Typography'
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
  } = route.params
  const t = useTheme()
  const {_} = useLingui()

  const setMinimalShellMode = useSetMinimalShellMode()
  const navigation = useNavigation<NavigationProp>()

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
  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack()
    }
  }, [navigation])
  useRefreshOnFocus(refetch)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View style={[a.flex_row, a.gap_sm, a.align_center, a.px_lg]}>
        <Button
          label={_(msg`Go back`)}
          size="small"
          variant="ghost"
          color="secondary"
          shape="square"
          onPress={onPressBack}
          hitSlop={HITSLOP_30}
          style={[
            {marginLeft: -Layout.BUTTON_VISUAL_ALIGNMENT_OFFSET},
            a.bg_transparent,
          ]}>
          <ButtonIcon icon={ArrowLeft_Stroke2_Corner0_Rounded} size="lg" />
        </Button>

        <Text style={[a.text_md, a.font_heavy, a.leading_tight]}>
          <Trans>Wallet</Trans>
        </Text>
      </View>

      <View style={[a.flex_1]}>
        <List
          ref={scrollElRef}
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
          onScrolledDownChange={setIsScrolledDown}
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
            additionalBottomInset={150}
          />
        )}
      </View>
    </Layout.Screen>
  )
}
