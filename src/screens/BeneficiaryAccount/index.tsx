import {useCallback, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_20, HITSLOP_30} from '#/lib/constants'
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
import {ArrowLeft_Stroke2_Corner0_Rounded} from '#/components/icons/Arrow'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import * as Layout from '#/components/Layout'
import RenderFooter from '#/components/RenderFooter'
import {Text} from '#/components/Typography'
import RenderAccounts from './features/RenderAccounts'

export default function BeneficiaryAccount() {
  const t = useTheme()
  const {_} = useLingui()
  const [query, setQuery] = useState('')

  const navigation = useNavigation<NavigationProp>()
  const setMinimalShellMode = useSetMinimalShellMode()

  const scrollElRef = useRef<ListMethods>(null)
  const data = Array.from({length: 20}, (_, i) => ({
    id: i.toString(),
    title: `Item ${i + 1}`,
  }))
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

  const MarketFooter = useCallback(() => {
    return <RenderFooter />
  }, [])

  const onPressBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack()
    }
  }, [navigation])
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
        <View style={[a.flex_row, a.align_center]}>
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
          hitSlop={HITSLOP_20}
          color="secondary"
          size="small"
          onPress={() => navigation.navigate('CreatBeneficiaryAccountScreen')}>
          <ButtonText style={[a.text_md]}>
            <Trans>Account</Trans>
          </ButtonText>
          <ButtonIcon icon={Plus} size="lg" />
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
              keyExtractor={item => item.id}
              renderItem={() => (
                <View>
                  <RenderAccounts />
                </View>
              )}
              showsVerticalScrollIndicator={false}
              // ListFooterComponent={
              //   <View style={[{height: initialHeaderHeight + 200}]} />
              // }
              ListFooterComponent={MarketFooter}
              // ListHeaderComponent={MarketTabHeader}
              // refreshing={isPTRing}
              // onRefresh={onRefresh}
              // headerOffset={headerOffset}
              // progressViewOffset={progressViewOffset}
              contentContainerStyle={{
                paddingBottom: 150,
                minHeight: Dimensions.get('window').height * 1.5,
              }}
              onScrolledDownChange={setIsScrolledDown}
              // onEndReached={onEndReached}
              onEndReachedThreshold={2} // number of posts left to trigger load more
              removeClippedSubviews={true}
              // extraData={extraData}
              // desktopFixedHeight={
              //   desktopFixedHeightOffset ? desktopFixedHeightOffset : true
              // }
              initialNumToRender={initialNumToRender}
              windowSize={9}
              maxToRenderPerBatch={isIOS ? 5 : 1}
              updateCellsBatchingPeriod={40}
              // onItemSeen={onItemSeen}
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
