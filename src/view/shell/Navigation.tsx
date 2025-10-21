import {Provider as AutoLockProvider} from '#/screens/Profile/context/autoLock/index'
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
        <AutoLockProvider>
          <MainNavigation />
        </AutoLockProvider>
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
