import {useCallback, useRef, useState} from 'react'
import {Dimensions, StyleSheet, View} from 'react-native'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {useNavigation} from '@react-navigation/native'

import {useInitialNumToRender} from '#/lib/hooks/useInitialNumToRender'
import {type NavigationProp} from '#/lib/routes/types'
import {isIOS, isNative} from '#/platform/detection'
import {useSetMinimalShellMode} from '#/state/shell'
import {List, type ListMethods} from '#/view/com/util/List'
import {LoadLatestBtn} from '#/view/com/util/load-latest/LoadLatestBtn'
import {atoms as a, useTheme} from '#/alf'
import {Button} from '#/components/Button'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import * as Layout from '#/components/Layout'
import {PolicyUpdateOverlay} from '#/components/PolicyUpdateOverlay'
import RenderFooter from '#/components/RenderFooter'
import {FontAwesome} from '#/constants/icons'
import MarketTabs from './features/MarketTabs'
import RenderMarketTrades from './features/RenderMarketTrades'

export default function MarketScreen() {
  const navigation = useNavigation<NavigationProp>()

  // const {state: policyUpdateState} = usePolicyUpdateContext()
  // const pagerRef = useRef<PagerRef>(null)
  // const onPageScrollStateChanged = useCallback(
  //   (state: 'idle' | 'dragging' | 'settling') => {
  //     'worklet'
  //     if (state === 'dragging') {
  //       setMinimalShellMode(false)
  //     }
  //   },
  //   [setMinimalShellMode],
  // )
  const t = useTheme()
  const {_} = useLingui()
  const setMinimalShellMode = useSetMinimalShellMode()
  // const [initialHeaderHeight] = React.useState(10)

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

  // const MarketTabHeader = useCallback(() => {
  //   return (
  //     <>
  //       <View style={[a.px_md]}>
  //         <Admonition type="warning">
  //           <Trans>
  //             Complete identity verification to access all services.
  //           </Trans>
  //         </Admonition>
  //         <View style={[a.mt_lg]}>
  //           <MarketTabs />
  //         </View>
  //       </View>
  //     </>
  //   )
  // }, [])

  return (
    <>
      <Layout.Screen testID="Markets" style={[t.atoms.bg]}>
        <View testID={'kk'}>
          <View>
            <View style={[a.mb_md, a.px_lg, a.justify_end, a.align_end]}>
              <Button
                style={[{backgroundColor: t.palette.contrast_25}]}
                size="small"
                color="secondary"
                label={_(msg`customer care`)}
                shape="square"
                onPress={() => navigation.navigate('OrdersScreen')}>
                <FontAwesome
                  name="file-text"
                  size={19}
                  style={[t.atoms.text_contrast_high]}
                />
              </Button>
            </View>
            <View>
              <MarketTabs />
            </View>
          </View>
          <List
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'kkk'}-flatlist` : undefined}
            ref={scrollElRef}
            data={data}
            keyExtractor={item => item.id}
            renderItem={() => (
              <View style={styles.item}>
                <RenderMarketTrades />
              </View>
            )}
            // ListFooterComponent={
            //   <View style={[{height: initialHeaderHeight + 200}]} />
            // }
            ListFooterComponent={MarketFooter}
            // ListHeaderComponent={}
            // refreshing={isPTRing}
            // onRefresh={onRefresh}
            // headerOffset={headerOffset}
            // progressViewOffset={progressViewOffset}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: 100,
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
              additionalBottomInset={200}
            />
          )}
        </View>
      </Layout.Screen>
      <PolicyUpdateOverlay />
    </>
  )
}

const styles = StyleSheet.create({
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
})
