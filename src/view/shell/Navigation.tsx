import {useEffect} from 'react'
import {BackHandler} from 'react-native'
import {SafeAreaProvider} from 'react-native-safe-area-context'

import {useCriticalUpdate} from '#/lib/hooks/useCriticalUpdate'
import {isAndroid} from '#/platform/detection'
import {useCloseAllActiveElements} from '#/state/util'
import NoInternetWrapper from '#/components/NoInternetWrapper'
import {useAuthStore} from '#/stores/authStore'
import AuthNavigation from './AuthNavigation'
import MainNavigation from './MainNavigation'

const AuthorizedNavigation = () => {
  const {isUserAuthenticated, getUserAccountType} = useAuthStore()

  if (
    isUserAuthenticated &&
    (getUserAccountType?.accountType === 'BUSINESS' ||
      getUserAccountType?.accountType === 'INDIVIDUAL')
  ) {
    return (
      <>
        <MainNavigation />
      </>
    )
  } else {
    return <AuthNavigation />
  }
}

export default function Navigation() {
  const closeAnyActiveElement = useCloseAllActiveElements()

  useEffect(() => {
    if (isAndroid) {
      const onBackPress = (): boolean => {
        const handled = closeAnyActiveElement()
        return Boolean(handled)
      }

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      )

      return () => subscription.remove()
    }
  }, [closeAnyActiveElement])

  // Call the hook here
  useCriticalUpdate()

  return (
    <>
      <SafeAreaProvider>
        <NoInternetWrapper>
          <AuthorizedNavigation />
        </NoInternetWrapper>
      </SafeAreaProvider>
    </>
  )
}
