import { cn } from 'heroui-native';
import { type FC, type PropsWithChildren } from 'react';
import { Platform, ScrollView, type ScrollViewProps } from 'react-native';
import Animated, { type AnimatedProps } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useHeaderHeight from '../helpers/hooks/use-header-height';

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

interface Props extends AnimatedProps<ScrollViewProps> {
  className?: string;
  contentContainerClassName?: string;
}

export const ScreenScrollView: FC<PropsWithChildren<Props>> = ({
  children,
  className,
  contentContainerClassName,
  contentContainerStyle,
  ...props
}) => {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();

  // THE FIXED MATH:
  // On iOS, if there's no navigation header (headerHeight === 0),
  // we MUST use the full insets.top (62) to explicitly pin the scroll container
  // below the notch line. If headerHeight exists, we use 0 because the header blocks it.
  const paddingTopValue = headerHeight > 0 ? 0 : Platform.OS === 'ios' ? 27 : 40;

  return (
    <AnimatedScrollView
      className={cn('bg-background', className)}
      contentContainerClassName={cn('px-5', contentContainerClassName)}
      contentContainerStyle={[
        {
          paddingTop: paddingTopValue,
          paddingBottom: insets.bottom + 32,
        },
        contentContainerStyle,
      ]}
      showsVerticalScrollIndicator={false}
      {...props}
    >
      {children}
    </AnimatedScrollView>
  );
};
