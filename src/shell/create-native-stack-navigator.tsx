import React from 'react'
import { type ParamListBase } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import {
  type NativeStackNavigationOptions,
} from '@react-navigation/native-stack'

// 1. Extend the default route options to support authorization metadata
export type GuardedNativeStackNavigationOptions = NativeStackNavigationOptions & {
  protected?: boolean
  guestOnly?: boolean
}

type NavigatorProps = React.ComponentProps<typeof DefaultNavigator> & {
  isAuthenticated: boolean
}

const { Navigator: DefaultNavigator, Screen } = createNativeStackNavigator()

function GuardedNavigator({
  children,
  isAuthenticated,
  initialRouteName,
  ...props
}: NavigatorProps) {
  // Filter screens dynamically based on authentication status
  const accessibleChildren = React.Children.toArray(children).filter((child) => {
    if (!React.isValidElement(child) || child.type !== Screen) {
      return true
    }

    const { options } = child.props as { options?: GuardedNativeStackNavigationOptions }

    // If screen is protected and user is not authenticated, drop it
    if (options?.protected && !isAuthenticated) {
      return false
    }

    // If screen is for guests only and user is authenticated, drop it
    if (options?.guestOnly && isAuthenticated) {
      return false
    }

    return true
  })

  // Fallback safety configuration: 
  // If the intended initialRouteName isn't available in the filtered list,
  // React Navigation will safely default to the first available element in the array.
  return (
    <DefaultNavigator {...props} initialRouteName={initialRouteName}>
      {accessibleChildren}
    </DefaultNavigator>
  )
}

// 2. Factory function to mimic standard React Navigation initialization
export function createGuardedNativeStackNavigator<
  ParamList extends ParamListBase = ParamListBase
>() {
  return {
    Navigator: GuardedNavigator as unknown as React.ComponentType<{
      initialRouteName?: keyof ParamList & string
      screenOptions?: GuardedNativeStackNavigationOptions
      children: React.ReactNode
      isAuthenticated: boolean
    }>,
    Screen: Screen as unknown as <RouteName extends keyof ParamList & string>(props: {
      name: RouteName
      component: React.ComponentType<any>
      options?: GuardedNativeStackNavigationOptions
    }) => React.JSX.Element,
  }
}