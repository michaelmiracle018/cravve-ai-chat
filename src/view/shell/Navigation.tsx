import {useEffect} from 'react'
import {BackHandler} from 'react-native'

import {isAndroid} from '#/platform/detection'
import {useCloseAnyActiveElement} from '#/state/util'
import NoInternetWrapper from '#/components/NoInternetWrapper'
import {useAuthStore} from '#/stores/authStore'
import AuthNavigation from './AuthNavigation'
import MainNavigation from './MainNavigation'

const AuthorizedNavigation = () => {
  const {isUserAuthenticated, getUserAccountType} = useAuthStore()

  const closeAnyActiveElement = useCloseAnyActiveElement()

  useEffect(() => {
    if (isAndroid) {
      const listener = BackHandler.addEventListener('hardwareBackPress', () => {
        return closeAnyActiveElement()
      })

      return () => {
        listener.remove()
      }
    }
  }, [closeAnyActiveElement])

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
  return (
    <>
      <NoInternetWrapper>
        <AuthorizedNavigation />
      </NoInternetWrapper>
    </>
  )
}
