

import React, { useCallback } from 'react'
import { Platform } from 'react-native'
import { isLiquidGlassAvailable } from 'expo-glass-effect'
import { useThemeColor } from 'heroui-native'

import Login from '#/screens/auth/login'
import Home from '#/screens/home'
// import PinLock from '#/screens/pin-lock'
import { ThemeToggle } from '#/components/theme-toggle'
import { useAppTheme } from '#/contexts/app-theme-context'
import { type RootStackParamList } from '#/types/navigation-types'
import { createGuardedNativeStackNavigator } from './create-native-stack-navigator'

// 1. Initialize the custom factory instance
const Stack = createGuardedNativeStackNavigator() 

interface NavigationProps {
  isAuthenticated: boolean
  isLoading: boolean
}

export default function MainNavigation({ isAuthenticated, isLoading }: NavigationProps) {
  const { isDark } = useAppTheme();
  const [themeColorForeground, themeColorBackground] = useThemeColor([
    'foreground',
    'background',
  ]);
  const _renderThemeToggle = useCallback(() => <ThemeToggle />, []);

//   const [isAppLocked, setIsAppLocked] = React.useState(false)
  if (isLoading) {
    return null 
  }
console.log(isAuthenticated ? 'HomeScreen' : 'SplashScreen');


  return (
    <React.Fragment>
    <Stack.Navigator 
      isAuthenticated={isAuthenticated} 
      initialRouteName={isAuthenticated ? 'HomeScreen' : 'SplashScreen'}
       screenOptions={{
        headerShown: true,
          headerTitleAlign: 'center',
          headerTransparent: true,
          headerBlurEffect: isDark ? 'dark' : 'light',
          headerTintColor: themeColorForeground,
          headerStyle: {
            backgroundColor: Platform.select({
              ios: undefined,
              android: themeColorBackground,
            }),
          },
          headerTitleStyle: {
            fontFamily: 'Inter_600SemiBold',
          },
          headerRight: _renderThemeToggle,
          headerBackButtonDisplayMode: 'generic',
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          fullScreenGestureEnabled: isLiquidGlassAvailable() ? false : true,
          contentStyle: {
            backgroundColor: themeColorBackground,
          },
        }}
    >
      {/* PROTECTED FLOWS */}
      <Stack.Screen
        name={"HomeScreen" as any}
        component={Home}
        options={{
          headerShown: true,
          protected: true,
        } as any}
      />


      {/* GUEST ONLY FLOWS */}
    
      <Stack.Screen
        name={"LoginScreen" as any}
        component={Login}
        options={{
          headerShown: false,
          guestOnly: true,
        } as any}
      />


    </Stack.Navigator>
    {/* {isAuthenticated && isAppLocked && (
        <PinLock onUnlockSuccess={() => setIsAppLocked(false)} />
      )} */}
    </React.Fragment>
  )
}

// =========================================================================
// PLACE THIS HERE: This links your screens to useNavigation() everywhere
// =========================================================================
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
