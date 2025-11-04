/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useState} from 'react'
import {View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useInfiniteQuery, useQueryClient} from '@tanstack/react-query'

import {HITSLOP_20} from '#/lib/constants'
import {type NavigationProp} from '#/lib/routes/types'
import ScrollableList from '#/view/com/util/ScrollableList'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import * as Layout from '#/components/Layout'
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
      <View style={[a.px_lg, a.h_full]}>
        <ScrollableList
          estimatedItemSize={50}
          keyboardShouldPersistTaps="handled"
          testID={true ? `${'kkk'}-flatlist` : undefined}
          data={currencyPair}
          keyExtractor={item => (item as unknown as QuoteProps)._id}
          renderItem={renderItemList}
          showsVerticalScrollIndicator={false}
          drawDistance={200}
          getItemType={(item, idx) => (idx < 7 ? idx : item.type)}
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
          scrollEnabled={!isFetchingNextPage}
          onEndReached={onEndReached}
          onEndReachedThreshold={1} // number of posts left to trigger load more
          removeClippedSubviews={true}
          additionalBottomInset={200}
        />
      </View>
    </Layout.Screen>
  )
}
