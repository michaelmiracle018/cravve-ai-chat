/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/display-name */
import {
  forwardRef,
  memo,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  RefreshControl,
  type ViewabilityConfig,
  type ViewToken,
} from 'react-native'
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
      onScroll,
      progressViewOffset,
      style,
      showScrollTopThreshold = 400,
      ...rest
    },
    ref,
  ) => {
    const internalListRef = useRef<FlashListRef<any> | null>(null)
    const [showScrollToTop, setShowScrollToTop] = useState(false)
    const {_} = useLingui()

    const t = useTheme()

    // Expose internal FlashList ref to parent
    useImperativeHandle(ref, () => internalListRef.current as FlashListRef<any>)

    // Optional refresh control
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

    // Viewability config for detecting visible items
    const viewabilityConfig = useRef<ViewabilityConfig>({
      itemVisiblePercentThreshold: 40,
      minimumViewTime: 500,
    }).current

    const onViewableItemsChanged = useCallback(
      (info: {viewableItems: Array<ViewToken>; changed: Array<ViewToken>}) => {
        if (!onItemSeen) return
        for (const item of info.changed) {
          if (item.isViewable) onItemSeen(item.item)
        }
      },
      [onItemSeen],
    )

    const handleScroll = useCallback(
      (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const offset = event.nativeEvent.contentOffset.y
        if (offset > showScrollTopThreshold && !showScrollToTop) {
          setShowScrollToTop(true)
        } else if (offset <= showScrollTopThreshold && showScrollToTop) {
          setShowScrollToTop(false)
        }

        onScroll?.(event)
      },
      [showScrollToTop, onScroll],
    )

    const scrollToTop = () => {
      requestAnimationFrame(() => {
        internalListRef.current?.scrollToOffset({
          offset: 0,
          animated: true,
        })
      })
    }

    // Handle header offset padding
    let contentOffset
    if (headerOffset != null) {
      style = addStyle(style, {paddingTop: headerOffset})
      contentOffset = {x: 0, y: headerOffset * -1}
    }

    return (
      <>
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
          scrollEventThrottle={16}
          onScroll={handleScroll}
          style={style}
          {...rest}
        />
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

// ✅ Memoized version — prevents unnecessary re-renders
export const ScrollableList = memo(ScrollableListComponent)
export default ScrollableList
