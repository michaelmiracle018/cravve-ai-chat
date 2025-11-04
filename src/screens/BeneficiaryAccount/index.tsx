/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useRef, useState} from 'react'
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  View,
} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useQuery} from '@tanstack/react-query'

import {HITSLOP_10} from '#/lib/constants'
import useDebounce from '#/lib/hooks/useDebounce'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type NavigationProp} from '#/lib/routes/types'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {BackButtonHeader} from '#/components/BackButtonHeader'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {SearchInput} from '#/components/forms/SearchInput'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import * as Layout from '#/components/Layout'
import {ListItem, type ListMethods} from '#/components/ListItem'
import NoItemFound from '#/components/NoItemFound'
import RenderFooter from '#/components/RenderFooter'
import {AllPAYMENTDETAILS} from '#/query-data/querykeys'
import {serviceGetAllPaymentDetails} from '#/services/payment.services'
import {
  type AllPaymentDetailsInterface,
  type AllPaymentDetailsProps,
} from '#/types'
import RenderAccounts from './features/RenderAccounts'

export default function BeneficiaryAccount() {
  const t = useTheme()
  const {_} = useLingui()
  const [query, setQuery] = useState('')
  const debouncedSearchPayment = useDebounce(query, 400)
  const initialNumToRender = useInitialNumToRender()

  const navigation = useNavigation<NavigationProp>()
  const listRef = useRef<ListMethods>(null)
  // State to track if we should show the button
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

  const {isLoading, data, refetch, isRefetching} = useQuery({
    queryKey: [AllPAYMENTDETAILS, debouncedSearchPayment],
    queryFn: ({queryKey}) => {
      const [_key, search] = queryKey
      return serviceGetAllPaymentDetails(search)
    },
  })

  const renderItemList = useCallback(
    ({item}: {item: AllPaymentDetailsInterface | any}) => (
      <RenderAccounts {...item} />
    ),
    [data, debouncedSearchPayment],
  )
  async function onRefresh() {
    refetch()
  }

  const renderFooter = useCallback(
    () => (
      <RenderFooter
        isLoadingPage={isLoading}
        isFetchingNextPageInfo={false}
        itemLenght={data?.length}
        hasNextPageInfo={false}
      />
    ),
    [isLoading, data?.length],
  )

  useRefreshOnFocus(refetch)

  const onPressBack = () => {
    navigation.goBack()
  }

  return (
    <Layout.Screen testID="WalletScreen" style={[t.atoms.bg]}>
      <View
        style={[
          a.px_lg,
          a.flex_row,
          a.justify_between,
          a.align_center,
          a.mb_md,
        ]}>
        <BackButtonHeader
          title={_(msg`Accounts`)}
          style={[a.px_0]}
          onPressBack={onPressBack}
        />

        <Button
          style={[{backgroundColor: t.palette.contrast_25}, a.gap_sm]}
          testID="profileHeaderDropdownBtn"
          label={_(msg`More options`)}
          hitSlop={HITSLOP_10}
          color="secondary"
          size="small"
          onPress={() =>
            navigation.navigate('CreatBeneficiaryAccountScreen', {
              currencyName: '',
              routeFrom: 'BeneficiaryAccountScreen',
            })
          }>
          <ButtonText style={[a.text_md]}>
            <Trans>Account</Trans>
          </ButtonText>
          <ButtonIcon icon={Plus} size="md" />
        </Button>
      </View>
      <View>
        <View style={[a.mt_sm]}>
          <View>
            <View style={[a.px_lg]}>
              <SearchInput
                value={query}
                onChangeText={t => setQuery(t)}
                onClearText={() => setQuery('')}
              />
            </View>
            <View
              style={[
                a.mt_lg,
                a.border_b,
                a.rounded_xs,
                a.flex_1,
                {borderColor: t.palette.contrast_25, borderWidth: 1},
              ]}
            />
          </View>
          <View style={[a.px_lg]}>
            <ListItem
              ref={listRef}
              onScroll={handleScroll}
              keyboardShouldPersistTaps="handled"
              testID={true ? `${'kkk'}-flatlist` : undefined}
              data={data}
              keyExtractor={item =>
                (item as unknown as AllPaymentDetailsProps)._id
              }
              renderItem={renderItemList}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={renderFooter}
              refreshing={isRefetching}
              ListEmptyComponent={
                <View>
                  {!isLoading && (
                    <NoItemFound text={_(msg`No Account Found`)} />
                  )}
                </View>
              }
              onRefresh={onRefresh}
              contentContainerStyle={{
                paddingBottom: 200,
                // minHeight: Dimensions.get('window').height * 1.5,
              }}
              onEndReachedThreshold={2}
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
        </View>
      </View>
    </Layout.Screen>
  )
}
