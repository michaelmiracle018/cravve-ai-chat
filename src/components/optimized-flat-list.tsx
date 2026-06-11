import { cn } from 'heroui-native';
import React, { useCallback, useImperativeHandle, useRef, useState } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  RefreshControl,
  FlatList as RNFlatList,
  type FlatListProps as RNFlatListProps,
  useWindowDimensions,
} from 'react-native';

// ==========================================
// 1. TypeScript Types & Props Definition
// ==========================================
export interface CustomFlatListProps<T> extends Omit<RNFlatListProps<T>, 'data' | 'renderItem'> {
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactElement;
  variant: 'carousel' | 'vertical-list';
  itemFixedSize?: number; // Represents height for lists, or width for carousels
  onIndexChanged?: (index: number) => void;
  className?: string; // Tailored for your NativeWind / HeroUI stack
}

// ==========================================
// 2. Component Implementation (ForwardRef Pattern)
// ==========================================
export const OptimizedFlatList = React.forwardRef(
  <T,>(props: CustomFlatListProps<T>, ref: React.ForwardedRef<RNFlatList<T>>) => {
    const {
      data,
      renderItem,
      variant,
      itemFixedSize,
      onIndexChanged,
      className,
      refreshing = false,
      onRefresh,
      ...restProps
    } = props;

    const { width: windowWidth } = useWindowDimensions();
    const [currentIndex, setCurrentIndex] = useState(0);
    const internalRef = useRef<RNFlatList<T>>(null);

    // Safely syncs the forwarded ref with our internal tracking ref
    useImperativeHandle(ref, () => internalRef.current!);

    const isCarousel = variant === 'carousel';
    const finalItemSize = itemFixedSize || (isCarousel ? windowWidth : 90);

    // Tracks active index to handle dot-indicators for onboarding flows
    const handleScroll = useCallback(
      (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (!isCarousel) return;

        const contentOffset = event.nativeEvent.contentOffset.x;
        const calculatedIndex = Math.round(contentOffset / finalItemSize);

        if (
          calculatedIndex !== currentIndex &&
          calculatedIndex >= 0 &&
          calculatedIndex < data.length
        ) {
          setCurrentIndex(calculatedIndex);
          if (onIndexChanged) {
            onIndexChanged(calculatedIndex);
          }
        }
      },
      [isCarousel, finalItemSize, currentIndex, data.length, onIndexChanged],
    );

    const keyExtractor = useCallback((item: any, index: number) => {
      return item?.id ? String(item.id) : String(index);
    }, []);

    // Pre-computes layouts perfectly on the native thread for a locked 60FPS
    const getItemLayout = useCallback(
      (_: any, index: number) => ({
        length: finalItemSize,
        offset: finalItemSize * index,
        index,
      }),
      [finalItemSize],
    );

    return (
      <RNFlatList
        ref={internalRef}
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        // Orientation settings
        horizontal={isCarousel}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={!isCarousel}
        // Snapping Carousel Physics Engine
        pagingEnabled={isCarousel}
        snapToInterval={isCarousel ? finalItemSize : undefined}
        snapToAlignment={isCarousel ? 'center' : undefined}
        decelerationRate={isCarousel ? 'fast' : 'normal'}
        onScroll={handleScroll}
        scrollEventThrottle={isCarousel ? 16 : undefined}
        // Refresh integration
        refreshing={refreshing ?? false} // <-- Fix 1: Fallback fallback to false if null/undefined
        onRefresh={onRefresh}
        refreshControl={
          onRefresh ? (
            <RefreshControl
              refreshing={!!refreshing} // <-- Fix 2: Forces boolean coercion (null/undefined becomes false)
              onRefresh={onRefresh}
              tintColor="#3b82f6"
              colors={['#3b82f6']}
            />
          ) : undefined
        }
        // Native Memory Tuning for 60FPS
        removeClippedSubviews={true}
        initialNumToRender={isCarousel ? 1 : 8}
        maxToRenderPerBatch={isCarousel ? 2 : 8}
        windowSize={isCarousel ? 3 : 5}
        // Styling merges default rules with dynamic custom classes using cn()
        className={cn('flex-1', isCarousel ? 'bg-transparent' : 'bg-gray-50', className)}
        {...restProps}
      />
    );
  },
) as <T>(
  props: CustomFlatListProps<T> & { ref?: React.ForwardedRef<RNFlatList<T>> },
) => React.ReactElement;

// Workaround for generic components losing display names during casting
(OptimizedFlatList as any).displayName = 'OptimizedFlatList';
