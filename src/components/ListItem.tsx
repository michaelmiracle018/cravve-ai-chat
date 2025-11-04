import React, {forwardRef, memo, useImperativeHandle} from 'react'
import {
  FlatList,
  type FlatListProps,
  RefreshControl,
  type ViewToken,
} from 'react-native'

import {useTheme} from '#/alf'

export type ListMethods = FlatList
export type ListProps<ItemT = any> = Omit<
  FlatListProps<ItemT>,
  'refreshControl' | 'contentOffset'
> & {
  headerOffset?: number
  refreshing?: boolean
  onRefresh?: () => void
  onItemSeen?: (item: ItemT) => void
  optimizeRendering?: boolean
}

const addStyle = (originalStyle: any, newStyle: any) => {
  if (Array.isArray(originalStyle)) {
    return [...originalStyle, newStyle]
  }
  return [originalStyle, newStyle]
}

export type ListRef = React.MutableRefObject<ListMethods | null>

let ListItem = forwardRef<ListMethods, ListProps>(
  (
    {
      refreshing,
      onRefresh,
      onItemSeen,
      headerOffset,
      style,
      progressViewOffset,
      automaticallyAdjustsScrollIndicatorInsets = false,
      optimizeRendering = true,
      ...props
    },
    ref,
  ): React.ReactElement => {
    const t = useTheme()

    // Setup viewability config if needed
    const [onViewableItemsChanged, viewabilityConfig] = React.useMemo(() => {
      if (!onItemSeen) return [undefined, undefined]
      return [
        (info: {
          viewableItems: Array<ViewToken>
          changed: Array<ViewToken>
        }) => {
          for (const item of info.changed) {
            if (item.isViewable) {
              onItemSeen(item.item)
            }
          }
        },
        {itemVisiblePercentThreshold: 40, minimumViewTime: 500},
      ]
    }, [onItemSeen])

    // Setup Refresh Control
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

    if (headerOffset != null) {
      style = addStyle(style, {paddingTop: headerOffset})
    }

    const flatListRef = React.useRef<FlatList>(null)

    useImperativeHandle(ref, () => flatListRef.current as ListMethods)

    return (
      <FlatList
        ref={flatListRef}
        showsVerticalScrollIndicator
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        // Performance optimization props to prevent "black spaces"
        removeClippedSubviews={optimizeRendering} // Highly effective for performance, but requires careful usage.
        windowSize={optimizeRendering ? 21 : undefined} // Helps pre-render items above and below the viewport. (Default is 21 frames)
        maxToRenderPerBatch={optimizeRendering ? 10 : undefined}
        {...props}
        automaticallyAdjustsScrollIndicatorInsets={
          automaticallyAdjustsScrollIndicatorInsets
        }
        onEndReachedThreshold={0}
        scrollIndicatorInsets={{
          top: headerOffset,
          right: 1,
          ...props.scrollIndicatorInsets,
        }}
        decelerationRate={'fast'}
        indicatorStyle={t.scheme === 'dark' ? 'white' : 'black'}
        refreshControl={refreshControl}
        style={style}
      />
    )
  },
)

ListItem.displayName = 'ListItem'
ListItem = memo(ListItem)
export {ListItem}

// Example usage in a parent component for "Scroll to Top" functionality:

/*
const ParentComponent = () => {
  const listRef = React.useRef<ListMethods>(null);

  const scrollToTop = () => {
    if (listRef.current) {
      listRef.current.scrollToOffset({ offset: 0, animated: true });
    }
  };

  return (
    <>
      <List
        ref={listRef}
        data={...}
        renderItem={...}
        // ... other props
      />
      <Button title="Scroll Up" onPress={scrollToTop} />
    </>
  );
};
*/
