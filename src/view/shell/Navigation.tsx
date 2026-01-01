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

  // 2. Call the hook here
  useCriticalUpdate()

  useEffect(() => {
    if (isAndroid) {
      const listener = BackHandler.addEventListener('hardwareBackPress', () => {
        closeAnyActiveElement()
        return true
      })

      return () => {
        listener.remove()
      }
    }
  }, [closeAnyActiveElement])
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
