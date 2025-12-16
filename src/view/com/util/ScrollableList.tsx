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

interface ScrollableListProps<T> extends Omit<
  FlashListProps<T>,
  'refreshControl'
> {
  refreshing?: boolean
  onRefresh?: () => void
  onItemSeen?: (item: T) => void
  headerOffset?: number
  progressViewOffset?: number
  estimatedItemSize: number
  showScrollTopThreshold?: number
  getItemType?: (item: T, index: number) => string | number
  additionalBottomInset?: number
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
      additionalBottomInset = 100,
      getItemType,
      ...rest
    },
    ref,
  ) => {
    const internalListRef = useRef<FlashListRef<any> | null>(null)
    const [showScrollToTop, setShowScrollToTop] = useState(false)
    const {_} = useLingui()
    const t = useTheme()

    useImperativeHandle(ref, () => internalListRef.current as FlashListRef<any>)

    let refreshControl
    if (refreshing !== undefined || onRefresh !== undefined) {
      refreshControl = (
        <RefreshControl
          key={t.atoms.text.color}
          refreshing={refreshing ?? false}
          onRefresh={onRefresh}
          tintColor={t.atoms.text.color}
          titleColor={t.atoms.text.color}
          progressViewOffset={progressViewOffset ?? headerOffset}
        />
      )
    }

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
          automaticallyAdjustContentInsets={true}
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
          getItemType={getItemType}
          style={style}
          decelerationRate={0.95}
          {...rest}
        />
        {showScrollToTop && (
          <LoadLatestBtn
            onPress={scrollToTop}
            label={_(msg`Load new posts`)}
            showIndicator={true}
            additionalBottomInset={additionalBottomInset}
          />
        )}
      </>
    )
  },
)

export const ScrollableList = memo(ScrollableListComponent)
export default ScrollableList
