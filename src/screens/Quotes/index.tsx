/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useRef, useState} from 'react'
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  View,
} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useInfiniteQuery, useQueryClient} from '@tanstack/react-query'

import {HITSLOP_20} from '#/lib/constants'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS} from '#/platform/detection'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import * as Layout from '#/components/Layout'
import {ListItem, type ListMethods} from '#/components/ListItem'
import NoItemFound from '#/components/NoItemFound'
import RenderFooter from '#/components/RenderFooter'
import {
  CURRENCY_PAIR_RATE,
  FILTER_PAYMENT,
  GET_ALL_ADVERTS,
} from '#/query-data/querykeys'
import {serviceGetAllCurrencyPair} from '#/services/currencyPair.services'
import {type QuoteProps} from '#/types'
import RenderQuotesList from './features/RenderQuotesList'

export default function Quotes() {
  const t = useTheme()
  const {_} = useLingui()
  const navigation = useNavigation<NavigationProp>()
  const queryClient = useQueryClient()
  const [isPTRing, setIsPTRing] = useState(false)
  const initialNumToRender = useInitialNumToRender()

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

  const {
    data,
    fetchNextPage,
    isLoading: isLoadingAdvert,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isError,
    isRefetching,
  } = useInfiniteQuery({
    queryKey: [GET_ALL_ADVERTS],
    queryFn: async ({pageParam = 1}) => {
      return await serviceGetAllCurrencyPair({
        selectedItem: 'All',
        pageParam,
      })
    },
    initialPageParam: 1,
    getNextPageParam: lastPage => lastPage?.nextPage ?? null,
    refetchOnMount: true,
  })

  const currencyPair = useMemo(() => {
    if (data?.pages) {
      let mergeData: any[] = []
      for (let d of data?.pages) {
        mergeData = mergeData.concat(...(d?.data || []))
      }
      return mergeData
    }
  }, [data?.pages])

  const onEndReached = useCallback(async () => {
    if (isFetchingNextPage || !hasNextPage || isError) return
    try {
      await fetchNextPage()
    } catch (error) {}
  }, [isFetchingNextPage, hasNextPage, isError, fetchNextPage])

  const MarketFooter = useCallback(() => {
    return (
      <RenderFooter
        isLoadingPage={isLoadingAdvert}
        isFetchingNextPageInfo={isFetchingNextPage}
        hasNextPageInfo={hasNextPage}
        itemLenght={currencyPair?.length}
      />
    )
  }, [
    isLoadingAdvert,
    isFetchingNextPage,
    currencyPair?.length,
    hasNextPage,
    isRefetching,
  ])

  const renderItemList = useCallback(
    ({item}: {item: QuoteProps | any}) => <RenderQuotesList {...item} />,
    [currencyPair],
  )
  const onRefresh = useCallback(async () => {
    setIsPTRing(true)
    await refetch()
    setIsPTRing(false)
  }, [refetch])

  // refetch on mount
  useRefreshOnFocus(refetch)

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View style={[a.px_lg, a.justify_end, a.align_end, a.mb_lg]}>
        <Button
          style={[{backgroundColor: t.palette.contrast_25}, a.gap_sm]}
          testID="profileHeaderDropdownBtn"
          label={_(msg`More options`)}
          hitSlop={HITSLOP_20}
          color="secondary"
          size="small"
          onPress={() => {
            ;(queryClient.invalidateQueries({queryKey: [CURRENCY_PAIR_RATE]}),
              queryClient.invalidateQueries({queryKey: [FILTER_PAYMENT]}),
              navigation.navigate('CreateQuoteScreen'))
          }}>
          <ButtonText style={[a.text_md]}>
            <Trans>Quote</Trans>
          </ButtonText>
          <ButtonIcon icon={Plus} size="lg" />
        </Button>
      </View>
      <View
        style={[
          a.border_b,
          a.rounded_xs,
          {borderColor: t.palette.contrast_25, borderWidth: 1},
        ]}
      />
      <View style={[a.px_lg]}>
        <ListItem
          ref={listRef}
          keyboardShouldPersistTaps="handled"
          testID={true ? `${'kkk'}-flatlist` : undefined}
          data={currencyPair}
          keyExtractor={item => (item as unknown as QuoteProps)._id}
          renderItem={renderItemList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View>
              {((!isFetchingNextPage && !isLoadingAdvert) ||
                currencyPair?.length === 0) && (
                <NoItemFound text={_(msg`No Quote Found`)} />
              )}
            </View>
          }
          ListFooterComponent={MarketFooter}
          refreshing={isPTRing}
          onRefresh={onRefresh}
          contentContainerStyle={{
            paddingBottom: 200,
            // minHeight: Dimensions.get('window').height * 1,
          }}
          onScroll={handleScroll}
          scrollEnabled={!isFetchingNextPage}
          onEndReached={onEndReached}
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
            additionalBottomInset={150}
          />
        )}
      </View>
    </Layout.Screen>
  )
}
