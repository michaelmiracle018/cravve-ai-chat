/* eslint-disable react/display-name */
import React, {
  forwardRef,
  memo,
  useImperativeHandle,
  useMemo,
  useRef,
} from 'react'
import {
  RefreshControl,
  type ViewabilityConfig,
  type ViewToken,
} from 'react-native'
import Animated, {
  runOnJS,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated'
import {msg} from '@lingui/macro'
import {useLingui} from '@lingui/react'
import {
  FlashList,
  type FlashListProps,
  type FlashListRef,
} from '@shopify/flash-list'

import {addStyle} from '#/lib/styles'
import {useTheme} from '#/alf'
import {LoadLatestBtn} from './load-latest/LoadLatestBtn'

interface ScrollableListProps<T>
  extends Omit<FlashListProps<T>, 'refreshControl'> {
  refreshing?: boolean
  onRefresh?: () => void
  onItemSeen?: (item: T) => void
  headerOffset?: number
  progressViewOffset?: number
  estimatedItemSize: number
  showScrollTopThreshold?: number
}

const SCROLL_THRESHOLD_DEFAULT = 400

const ScrollableListComponent = forwardRef<
  FlashListRef<any>,
  ScrollableListProps<any>
>(
  (
    {
      refreshing,
      onRefresh,
      onItemSeen,
      headerOffset,
      progressViewOffset,
      style,
      showScrollTopThreshold = SCROLL_THRESHOLD_DEFAULT,
      ...rest
    },
    ref,
  ) => {
    const t = useTheme()
    const {_} = useLingui()
    const internalListRef = useRef<FlashListRef<any> | null>(null)
    const isScrolledDown = useSharedValue(false)
    const [showScrollToTop, setShowScrollToTop] = React.useState(false)

    useImperativeHandle(ref, () => internalListRef.current as FlashListRef<any>)

    function handleScrollChange(didScrollDown: boolean) {
      setShowScrollToTop(didScrollDown)
    }

    // === Reanimated Scroll Handler ===
    const scrollHandler = useAnimatedScrollHandler({
      onScroll: e => {
        const y = e.contentOffset.y
        const didScrollDown = y > showScrollTopThreshold
        if (isScrolledDown.get() !== didScrollDown) {
          isScrolledDown.set(didScrollDown)
          runOnJS(handleScrollChange)(didScrollDown)
        }
      },
    })

    // === Viewability Tracking ===
    const viewabilityConfig = useMemo<ViewabilityConfig>(
      () => ({
        itemVisiblePercentThreshold: 40,
        minimumViewTime: 500,
      }),
      [],
    )

    const onViewableItemsChanged = React.useCallback(
      (info: {viewableItems: Array<ViewToken>; changed: Array<ViewToken>}) => {
        if (!onItemSeen) return
        for (const item of info.changed) {
          if (item.isViewable) onItemSeen(item.item)
        }
      },
      [onItemSeen],
    )

    // === Refresh Control ===
    const refreshControl =
      refreshing !== undefined || onRefresh ? (
        <RefreshControl
          key={t.atoms.text.color}
          refreshing={refreshing ?? false}
          onRefresh={onRefresh}
          tintColor={t.atoms.text.color}
          titleColor={t.atoms.text.color}
          progressViewOffset={progressViewOffset ?? headerOffset}
        />
      ) : undefined

    // === Header Offset Padding ===
    let contentOffset
    if (headerOffset != null) {
      style = addStyle(style, {paddingTop: headerOffset})
      contentOffset = {x: 0, y: headerOffset * -1}
    }

    // === Scroll to top ===
    const scrollToTop = () => {
      requestAnimationFrame(() => {
        internalListRef.current?.scrollToOffset({offset: 0, animated: true})
      })
    }

    return (
      <>
        <Animated.View style={{flex: 1}}>
          <FlashList
            ref={internalListRef}
            showsVerticalScrollIndicator
            automaticallyAdjustContentInsets={false}
            indicatorStyle={t.scheme === 'dark' ? 'white' : 'black'}
            contentOffset={contentOffset}
            refreshControl={refreshControl}
            viewabilityConfig={onItemSeen ? viewabilityConfig : undefined}
            onViewableItemsChanged={
              onItemSeen ? onViewableItemsChanged : undefined
            }
            removeClippedSubviews={false}
            scrollEventThrottle={1}
            onScroll={scrollHandler}
            style={[style]}
            {...rest}
          />
        </Animated.View>

        {showScrollToTop && (
          <LoadLatestBtn
            onPress={scrollToTop}
            label={_(msg`Load new posts`)}
            showIndicator={true}
            additionalBottomInset={100}
          />
        )}
      </>
    )
  },
)

export const ScrollableList = memo(ScrollableListComponent)
export default ScrollableList
