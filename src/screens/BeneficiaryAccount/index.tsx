/* eslint-disable react-hooks/exhaustive-deps */

import {useCallback, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'
import {useQuery} from '@tanstack/react-query'

import {HITSLOP_10, HITSLOP_30} from '#/lib/constants'
import useDebounce from '#/lib/hooks/useDebounce'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {SearchInput} from '#/components/forms/SearchInput'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {useRefreshOnFocus} from '#/components/hooks/useRefreshOnFocus'
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import * as Layout from '#/components/Layout'
import NoItemFound from '#/components/NoItemFound'
import RenderFooter from '#/components/RenderFooter'
import {Text} from '#/components/Typography'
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

  const navigation = useNavigation<NavigationProp>()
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

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack()
    }
  }, [navigation])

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
        <View style={[a.flex_row, a.align_center, a.gap_sm]}>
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
            <Trans>Accounts</Trans>
          </Text>
        </View>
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
            <List
              keyboardShouldPersistTaps="handled"
              testID={true ? `${'kkk'}-flatlist` : undefined}
              ref={scrollElRef}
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
                paddingBottom: 50,
                minHeight: Dimensions.get('window').height * 1.5,
              }}
              onScrolledDownChange={setIsScrolledDown}
              onEndReachedThreshold={2}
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
                additionalBottomInset={250}
              />
            )}
          </View>
        </View>
      </View>
    </Layout.Screen>
  )
}
