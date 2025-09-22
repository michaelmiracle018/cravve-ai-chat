import React, {useCallback, useRef, useState} from 'react'
import {Dimensions, StyleSheet, View} from 'react-native'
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
// import {Admonition} from '#/components/Admonition'
import {Button, ButtonIcon, ButtonText} from '#/components/Button'
import {useHeaderOffset} from '#/components/hooks/useHeaderOffset'
import {DotGrid_Stroke2_Corner0_Rounded as Ellipsis} from '#/components/icons/DotGrid'
import * as Layout from '#/components/Layout'
import {PolicyUpdateOverlay} from '#/components/PolicyUpdateOverlay'
import {Text} from '#/components/Typography'
import {AntDesign} from '#/constants/icons'
import {addCommas} from '#/utils/addCommas'
import MarketTabs from './features/MarketTabs'

export default function MarketScreen() {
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
  const [initialHeaderHeight] = React.useState(10)
  const navigation = useNavigation<NavigationProp>()

  const scrollElRef = useRef<ListMethods>(null)
  const data = Array.from({length: 100}, (_, i) => ({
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

  return (
    <>
      <Layout.Screen testID="Markets" style={[t.atoms.bg]}>
        <View testID={'kk'}>
          <View>
            <View style={[a.px_md, a.flex_row, a.justify_end, a.align_center]}>
              {/* <Text style={[a.font_bold, a.text_xl]}>Fx Markets</Text> */}
              <View
                style={[
                  a.flex_row,
                  a.justify_between,
                  a.align_center,
                  a.gap_md,
                  a.pb_sm,
                ]}>
                <Button
                  style={[{backgroundColor: t.palette.contrast_50}]}
                  size="small"
                  color="secondary"
                  label={_(msg`Sign Up`)}
                  shape="square"
                  onPress={() => navigation.navigate('Examples')}>
                  <AntDesign
                    name="customerservice"
                    size={24}
                    style={[t.atoms.text_contrast_high]}
                  />
                </Button>
                <Button
                  style={[{backgroundColor: t.palette.contrast_50}]}
                  testID="profileHeaderDropdownBtn"
                  label={_(msg`More options`)}
                  hitSlop={HITSLOP_20}
                  variant="solid"
                  color="secondary"
                  size="small"
                  shape="round">
                  <ButtonIcon icon={Ellipsis} size="sm" />
                </Button>
              </View>
            </View>
            {/* <View style={[a.mt_sm, a.px_md]}>
              <Button
                style={[{backgroundColor: t.palette.primary_600}]}
                label="Login"
                color="primary"
                size="large"
                onPress={() => navigation.navigate('Examples')}>
                <ButtonText>Examples</ButtonText>
              </Button>
            </View> */}
          </View>
          <List
            keyboardShouldPersistTaps="handled"
            testID={true ? `${'kkk'}-flatlist` : undefined}
            ref={scrollElRef}
            data={data}
            keyExtractor={item => item.id}
            renderItem={() => (
              <View style={styles.item}>
                <View style={[a.flex_row, a.justify_between, a.align_end]}>
                  <View>
                    <Text style={[a.text_md, a.font_bold]}>Fx Chain</Text>
                    <View style={[a.flex_row, a.align_center, a.gap_sm]}>
                      <View
                        style={[
                          a.border,
                          a.rounded_full,
                          a.flex_row,
                          a.flex,
                          a.justify_center,
                          a.align_center,
                          {width: 22, height: 22},
                        ]}>
                        <Text style={[a.text_center]}>M</Text>
                      </View>
                      <Text>SendAfrika</Text>
                    </View>
                    <View
                      style={[a.flex_row, a.align_center, a.gap_sm, a.mt_xs]}>
                      <Text style={[a.font_bold]}>NGN</Text>
                      <Text style={[a.font_bold]}>1000</Text>
                      <Text style={[a.font_bold]}>=</Text>
                      <Text style={[a.font_bold]}>GHS</Text>
                      <Text style={[a.font_bold]}>8.5</Text>
                    </View>
                    <View style={[a.mt_xs, a.flex_row]}>
                      <Text style={[a.text_md]}>
                        <Trans>Limit:</Trans>
                      </Text>
                      <View style={[a.flex_row, a.gap_xs]}>
                        <Text>
                          {' '}
                          ({addCommas(1000)} {''} - {addCommas(4000)}){' '}
                        </Text>
                      </View>
                      <Text>NGN</Text>
                    </View>
                    <View style={[a.mt_xs, a.flex_row]}>
                      <Text style={[a.text_md]}>
                        <Trans>Limit:</Trans>
                      </Text>
                      <View style={[a.flex_row, a.gap_xs]}>
                        <Text>
                          {' '}
                          ({addCommas(100)} {''} - {addCommas(4000)}){' '}
                        </Text>
                      </View>
                      <Text>GHS</Text>
                    </View>
                  </View>
                  <View>
                    <Button
                      style={[
                        a.mt_2xl,
                        {backgroundColor: t.palette.primary_600},
                      ]}
                      label="Login"
                      color="primary"
                      size="small"
                      disabled={false}
                      onPress={() => {}}>
                      <ButtonText>
                        <Trans>Trade</Trans>
                      </ButtonText>
                    </Button>
                  </View>
                </View>
              </View>
            )}
            ListFooterComponent={
              <View style={[{height: initialHeaderHeight + 200}]} />
            }
            // ListFooterComponent={FeedFooter}
            ListHeaderComponent={
              <>
                <View style={[a.px_md]}>
                  {/* <Admonition type="warning">
                    <Trans>
                      Complete identity verification to access all services.
                    </Trans>
                  </Admonition> */}
                  <View style={[a.mt_lg]}>
                    <MarketTabs />
                  </View>
                </View>
              </>
            }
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
      <PolicyUpdateOverlay />
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    backgroundColor: '#fff',
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  text: {
    fontSize: 16,
  },
})
