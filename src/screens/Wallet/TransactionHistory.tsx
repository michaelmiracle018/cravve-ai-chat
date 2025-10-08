/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useInfiniteQuery} from '@tanstack/react-query'

import {HITSLOP_20, HITSLOP_30} from '#/lib/constants'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon} from '#/components/Button'
import * as Dialog from '#/components/Dialog'
import TransactionTypeDialog from '#/components/dialogs/TransactionTypeDialog'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import * as Layout from '#/components/Layout'
import NoItemFound from '#/components/NoItemFound'
import RenderFooter from '#/components/RenderFooter'
import {Text} from '#/components/Typography'
import {Entypo} from '#/constants/icons'
import {FETCH_ALL_TRANSACTION_HISTORY} from '#/query-data/querykeys'
import {getAllTransactionHistory} from '#/services/transaction.history.services'
import {type TransactionsHistoryFlashListProps} from '#/types'
import {useTransactionsHistorySelector} from './context/transactionHistoryContext'
import RenderTransactionNew from './features/RenderTransactionNew'
import TransactionHistoryTab from './features/TransactionHistoryTab'

export default function TransactionHistory() {
  const transactionTypeDialogControl = Dialog.useDialogControl()

  const navigation = useNavigation<NavigationProp>()

  const t = useTheme()
  const {_} = useLingui()
  const {selectTransactionType, filterTransactionsHistory} =
    useTransactionsHistorySelector()
  const transactionType = selectTransactionType?.title

  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const initialNumToRender = useInitialNumToRender()
  const headerOffset = useHeaderOffset()
  const setMinimalShellMode = useSetMinimalShellMode()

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
    queryKey: [
      FETCH_ALL_TRANSACTION_HISTORY,
      {filterTransactionsHistory, transactionType},
    ],
    refetchOnMount: true,
    queryFn: ({pageParam = 1}) =>
      getAllTransactionHistory({
        status: filterTransactionsHistory,
        limit: 15,
        transactionType,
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
  }, [data, filterTransactionsHistory])

  const renderItemList = useCallback(
    ({item}: {item: TransactionsHistoryFlashListProps | any}) => (
      <RenderTransactionNew {...item} />
    ),
    [filterTransactionsHistory, transactionHistoryData],
  )

  async function onRefresh() {
    await refetch()
  }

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
  }, [isLoading, isFetchingNextPage, hasNextPage, isRefetching])

  useRefreshOnFocus(refetch)

  useEffect(() => {
    const timeout = setTimeout(scrollToTop, 100)
    return () => clearTimeout(timeout)
  }, [transactionType])

  console.log(hasNextPage, 'KKKKKKKKK')

  return (
    <>
      <Layout.Screen testID="transaction" style={[t.atoms.bg]}>
        <View
          style={[
            a.px_lg,
            a.flex_row,
            a.justify_between,
            a.align_center,
            a.pb_lg,
          ]}>
          <View style={[a.flex_row, a.align_center, a.gap_sm]}>
            <View style={[a.flex_row, a.align_center]}>
              <Button
                label={_(msg`Go back`)}
                size="small"
                variant="ghost"
                color="secondary"
                shape="square"
                onPress={() => {
                  navigation.goBack()
                }}
                hitSlop={HITSLOP_30}
                style={[
                  {marginLeft: -Layout.BUTTON_VISUAL_ALIGNMENT_OFFSET},
                  a.bg_transparent,
                ]}>
                <ButtonIcon
                  icon={ArrowLeft_Stroke2_Corner0_Rounded}
                  size="lg"
                />
              </Button>

              <Text style={[a.text_md, a.font_heavy, a.leading_tight]}>
                <Trans>Transactions</Trans>
              </Text>
            </View>
          </View>
          <Button
            style={[
              a.justify_center,
              a.align_center,
              a.rounded_full,
              {
                backgroundColor: t.palette.contrast_25,
                width: 42,
                height: 42,
              },
            ]}
            label={_(msg`wallet`)}
            hitSlop={HITSLOP_20}
            color="secondary"
            size="small"
            onPress={() => transactionTypeDialogControl.open()}>
            <Entypo
              name="dots-three-vertical"
              size={18}
              style={[{color: t.palette.contrast_900}]}
            />
          </Button>
        </View>
        <View>
          <TransactionHistoryTab />
        </View>

        <View>
          <List
            key={transactionType}
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'transaction'}-flatlist` : undefined}
            ref={scrollElRef}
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
            refreshing={isRefetching}
            onRefresh={onRefresh}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              {
                paddingBottom: 150,
                minHeight: Dimensions.get('window').height * 2,
              },
            ]}
            onScrolledDownChange={setIsScrolledDown}
            onEndReached={LoadMoreTransaction}
            onEndReachedThreshold={0.5}
            removeClippedSubviews={true}
            scrollEnabled={!isFetchingNextPage}
            initialNumToRender={initialNumToRender}
            windowSize={9}
            maxToRenderPerBatch={isIOS ? 5 : 1}
            updateCellsBatchingPeriod={40}
            scrollEventThrottle={16}
            decelerationRate={0.94}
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
      <TransactionTypeDialog dialogControl={transactionTypeDialogControl} />
    </>
  )
}
