import {useCallback, useRef, useState} from 'react'
import {Dimensions, View} from 'react-native'
import {msg, Trans} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {HITSLOP_20} from '#/lib/constants'
import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {PlusLarge_Stroke2_Corner0_Rounded as Plus} from '#/components/icons/Plus'
import * as Layout from '#/components/Layout'
import RenderFooter from '#/components/RenderFooter'
import RenderQuotesList from './features/RenderQuotesList'

export default function Quotes() {
  const t = useTheme()
  const {_} = useLingui()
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

  return (
    <Layout.Screen testID="HomeScreen" style={[t.atoms.bg]}>
      <View style={[a.px_lg, a.justify_end, a.align_end, a.mb_md]}>
        <Button
          style={[{backgroundColor: t.palette.contrast_25}, a.gap_sm]}
          testID="profileHeaderDropdownBtn"
          label={_(msg`More options`)}
          hitSlop={HITSLOP_20}
          color="secondary"
          size="small"
          onPress={() => navigation.navigate('CreateQuoteScreen')}>
          <ButtonText style={[a.text_md]}>
            <Trans>Quote</Trans>
          </ButtonText>
          <ButtonIcon icon={Plus} size="lg" />
        </Button>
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
              <RenderQuotesList />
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
          />
        )}
      </View>
    </Layout.Screen>
  )
}
