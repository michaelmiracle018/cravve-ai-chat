import { type ReactNode } from 'react'
import { type ParamListBase } from '@react-navigation/native'
import { type NativeStackNavigationOptions } from '@react-navigation/native-stack'

// 1. Extend standard NativeStack options with our custom auth flags
export interface GuardedNativeStackNavigationOptions extends NativeStackNavigationOptions {
  protected?: boolean
  guestOnly?: boolean
}

// 2. Define types for the custom Navigator wrapper props
export interface GuardedNavigatorProps {
  children: ReactNode
  isAuthenticated: boolean
  initialRouteName?: string
  screenOptions?: GuardedNativeStackNavigationOptions
}

// 3. Define the structural shape returned by the factory function
export interface GuardedStackNavigator<ParamList extends ParamListBase> {
  Navigator: React.ComponentType<{
    initialRouteName?: keyof ParamList & string
    screenOptions?: GuardedNativeStackNavigationOptions
    children: ReactNode
    isAuthenticated: boolean
  }>
  Screen: <RouteName extends keyof ParamList & string>(props: {
    name: RouteName
    component: React.ComponentType<any>
    options?: GuardedNativeStackNavigationOptions
  }) => React.JSX.Element
}

export type RootStackParamList = {
  SplashScreen: undefined; // undefined means the route doesn't take any parameters
  LoginScreen: undefined;
  HomeScreen: undefined;
  // Add other screens here as your app grows, like:
  // ProfileScreen: { userId: string }; 
};