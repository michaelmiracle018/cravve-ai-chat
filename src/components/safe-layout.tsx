import { cn } from 'heroui-native';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView, type SafeAreaViewProps } from 'react-native-safe-area-context';

export interface SafeLayoutProps extends SafeAreaViewProps {
  className?: string;
}

export const SafeLayout = React.forwardRef<View, SafeLayoutProps>((props, ref) => {
  const { className, children, style, ...restProps } = props;

  return (
    <SafeAreaView
      ref={ref}
      // REMOVE mode="margin" if it's there — use default padding mode
      // This native style array guarantees it takes up the full mobile screen
      style={[{ flex: 1 }, style]}
      className={cn('bg-background', className)}
      {...restProps}
    >
      {children}
    </SafeAreaView>
  );
});

SafeLayout.displayName = 'SafeLayout';
